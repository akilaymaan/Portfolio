import { expect, test, type Page } from "@playwright/test";

test.use({ baseURL: process.env.PORTFOLIO_URL ?? "http://localhost:3000" });

const visit = async (page: Page, url: string) => {
  await page.goto(url);
  await page.waitForSelector("html[data-hydrated]");
};

test("desktop navigation hides the mobile menu control", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await visit(page, "/");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
  await page
    .locator("#projects")
    .evaluate((section) =>
      section.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  await expect(
    page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Projects", exact: true }),
  ).toHaveAttribute("aria-current", "location");
});

test("contact navigation is active at the bottom of a tall viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1200 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Contact", exact: true })).toHaveAttribute("aria-current", "location");
});

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test(`section headings are unclipped and hydration is clean with motion ${reducedMotion}`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.emulateMedia({ reducedMotion });
    await visit(page, "/");
    for (const heading of await page.locator("h2.section-heading").all()) {
      await heading.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          heading.evaluate((element) => {
            const text =
              element.querySelector("span span") ??
              element.querySelector("span");
            if (!text) return false;
            const outer = element.getBoundingClientRect();
            const inner = text.getBoundingClientRect();
            return (
              inner.top >= outer.top - 1 &&
              inner.bottom <= outer.bottom + 1 &&
              getComputedStyle(text).opacity === "1"
            );
          }),
        )
        .toBe(true);
    }
    expect(errors).toEqual([]);
  });
}

test("theme follows the system, persists a choice, and has no hydration errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await visit(page, "/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(errors).toEqual([]);
});

test("mobile navigation opens, closes on Escape, and reaches projects", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await visit(page, "/");
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "Projects" })
    .click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
});

test("project filtering and modal keyboard navigation work", async ({
  page,
}) => {
  await visit(page, "/");
  const projects = page.locator("#projects");
  await projects.getByRole("button", { name: "AI", exact: true }).click();
  await expect(projects.locator("article")).toHaveCount(2);
  await projects.getByRole("button", { name: "All", exact: true }).click();
  await expect(projects.locator("article")).toHaveCount(8);
  const trigger = page.getByRole("button", {
    name: "Open case study for HemoLink",
  });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    dialog.getByRole("link", { name: "View source on GitHub" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("layout stays within the viewport at mobile, tablet, and desktop sizes", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await visit(page, "/");
    await expect(
      page.getByRole("button", { name: /Switch to .* mode/ }),
    ).toBeVisible();
    const overflowing = await page.locator("main").evaluate((main) =>
      Array.from(main.querySelectorAll("a, button, .chip, h1, h2, p"))
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          return (
            rect.width > 0 && (rect.right > innerWidth + 1 || rect.left < -1)
          );
        })
        .map((element) => element.textContent?.trim().slice(0, 70)),
    );
    expect(overflowing, `Overflow at ${width}px`).toEqual([]);
    if (width === 1440) {
      await page.evaluate(() => document.fonts.ready);
      const headline = await page.locator("h1").boundingBox();
      expect(headline!.height).toBeLessThan(180);
    }
  }
});

test("reduced motion disables continuous decorative animation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const infiniteAnimations = await page.evaluate(
    () =>
      document
        .getAnimations()
        .filter(
          (animation) => animation.effect?.getTiming().iterations === Infinity,
        ).length,
  );
  expect(infiniteAnimations).toBe(0);
});

test("system theme changes and blocked storage are handled", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw new Error("Storage unavailable");
    };
    Storage.prototype.setItem = () => {
      throw new Error("Storage unavailable");
    };
  });
  await page.emulateMedia({ colorScheme: "light" });
  await visit(page, "/");
  await expect(
    page.getByRole("button", { name: "Switch to dark mode" }),
  ).toBeVisible();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("hero, case study disclosure, and copy email interactions work", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await visit(page, "/");
  await page.locator("#nebula summary").click();
  await expect(page.locator("#nebula details")).toHaveAttribute("open", "");
  await expect(
    page.locator("#nebula").getByRole("heading", { name: "The Problem" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Email copied to clipboard.",
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "akilaymaan@gmail.com",
  );
});

test("featured projects and recognition link to their official sources", async ({
  page,
}) => {
  const arc = "https://x.com/arc/status/2120592401853276396";
  const showcase = "https://ethglobal.com/showcase/dabba-24kbh";
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/");
  const dabba = page.locator("#dabba");
  await expect(dabba.locator(".badge")).toHaveText(/Arc Special Mention/i);
  await expect(
    dabba.getByRole("link", { name: "Arc's announcement" }),
  ).toHaveAttribute("href", arc);
  await expect(
    dabba.getByRole("link", { name: "ETHGlobal showcase" }),
  ).toHaveAttribute("href", showcase);
  await expect(
    dabba.getByRole("link", { name: "Explore the source" }),
  ).toHaveAttribute("href", "https://github.com/akilaymaan/Tiffin-Fi");
  await expect(page.locator("#nebula .badge")).toHaveText(/Winner/i);
  const recognition = page.locator("#achievements");
  await expect(recognition.getByRole("listitem")).toHaveCount(3);
  await expect(
    recognition.getByRole("link", { name: "Arc's announcement" }),
  ).toHaveAttribute("href", arc);
  await page.locator("#dabba summary").click();
  await expect(
    page.locator("#dabba").getByRole("heading", { name: "Testing" }),
  ).toBeVisible();
  const openBucket = page.locator("#openbucket");
  await expect(openBucket.getByText(/Monad Blitz Hackathon/)).toBeVisible();
  // a hackathon build with no award gets no recognition badge
  await expect(openBucket.locator(".badge")).toHaveCount(0);
  await expect(
    openBucket.getByRole("link", { name: "Explore the source" }),
  ).toHaveAttribute("href", "https://github.com/akilaymaan/open-bucket");
  await openBucket.locator("summary").click();
  await expect(
    openBucket.getByRole("heading", { name: "Testing" }),
  ).toBeVisible();
});

test("project dialog fits a short mobile screen and restores page interaction", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await visit(page, "/");
  await page
    .getByRole("button", { name: "Open case study for HemoLink" })
    .click();
  const dialog = page.getByRole("dialog");
  const bounds = await dialog.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.width).toBeLessThanOrEqual(320);
  expect(bounds!.height).toBeLessThanOrEqual(480);
  await expect(dialog.getByRole("button", { name: "Close" })).toBeInViewport();
  await expect(
    dialog.getByRole("link", { name: "View source on GitHub" }),
  ).toBeInViewport();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
});

test("cv page renders the résumé and serves the PDF", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/cv");
  await expect(
    page.getByRole("heading", { level: 1, name: "Akil Ayman" }),
  ).toBeVisible();
  for (const section of [
    "Summary",
    "Experience",
    "Technical Skills",
    "Selected Projects",
    "Achievements & Recognition",
    "Certifications",
    "Education",
  ]) {
    await expect(
      page.getByRole("heading", { name: section, exact: true }),
    ).toBeVisible();
  }
  for (const link of await page
    .getByRole("link", { name: /Download PDF|akil-ayman-resume\.pdf/ })
    .all()) {
    await expect(link).toHaveAttribute("href", "/akil-ayman-resume.pdf");
    await expect(link).toHaveAttribute("download", "");
  }
  const response = await page.request.get("/akil-ayman-resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("pdf");
});

test("cv navigation lands at the top of the page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await visit(page, "/");
  await page.evaluate(() =>
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    }),
  );
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "CV", exact: true })
    .click();
  await expect(page).toHaveURL(/\/cv$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(
    page.getByRole("heading", { level: 1, name: "Akil Ayman" }),
  ).toBeInViewport();
});

test("cv navigation works from home and back to sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit(page, "/");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "CV", exact: true })
    .click();
  await expect(page).toHaveURL(/\/cv$/);
  await expect(
    page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "CV", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await expect(page).toHaveURL(/#projects$/);
});

test("cv page stays within the viewport on mobile", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await visit(page, "/cv");
    const overflowing = await page.locator("main").evaluate((main) =>
      Array.from(main.querySelectorAll("a, button, h1, h2, h3, p, li, dt, dd"))
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          return (
            rect.width > 0 && (rect.right > innerWidth + 1 || rect.left < -1)
          );
        })
        .map((element) => element.textContent?.trim().slice(0, 70)),
    );
    expect(overflowing, `CV overflow at ${width}px`).toEqual([]);
  }
});

test("light and dark text tokens meet AA contrast", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await visit(page, "/");
  for (const theme of ["light", "dark"]) {
    if (theme === "dark")
      await page.getByRole("button", { name: "Switch to dark mode" }).click();
    const contrasts = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const luminance = (token: string) => {
        const hex = style.getPropertyValue(token).trim().slice(1);
        const color =
          hex.length === 3
            ? hex
                .split("")
                .map((digit) => digit + digit)
                .join("")
            : hex;
        const rgb = [0, 2, 4]
          .map((offset) => parseInt(color.slice(offset, offset + 2), 16) / 255)
          .map((channel) =>
            channel <= 0.04045
              ? channel / 12.92
              : ((channel + 0.055) / 1.055) ** 2.4,
          );
        return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
      };
      return [
        ["--ink", "--paper"],
        ["--muted", "--paper"],
        ["--muted", "--card"],
        ["--muted", "--surface"],
        ["--accent", "--paper"],
        ["--accent-ink", "--accent"],
      ].map(([fg, bg]) => {
        const a = luminance(fg),
          b = luminance(bg);
        return {
          pair: `${fg}/${bg}`,
          ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
        };
      });
    });
    for (const contrast of contrasts)
      expect(
        contrast.ratio,
        `${theme}: ${contrast.pair}`,
      ).toBeGreaterThanOrEqual(4.5);
  }
});
