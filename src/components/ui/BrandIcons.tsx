/**
 * Brand marks. lucide-react v1 removed its brand icon set, so these are
 * inline paths with a lucide-compatible props signature.
 */
type Props = { size?: number; className?: string };

export function Github({ size = 16, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.634 22.414c.575.106.786-.25.786-.556 0-.274-.01-1-.016-1.962-3.198.695-3.873-1.542-3.873-1.542-.523-1.329-1.277-1.682-1.277-1.682-1.044-.714.079-.699.079-.699 1.154.081 1.762 1.185 1.762 1.185 1.026 1.758 2.691 1.25 3.346.956.104-.743.401-1.25.73-1.538-2.553-.291-5.238-1.277-5.238-5.683 0-1.255.449-2.281 1.184-3.086-.119-.291-.513-1.461.112-3.046 0 0 .966-.309 3.164 1.179a10.98 10.98 0 0 1 2.88-.388c.977.004 1.962.132 2.882.388 2.196-1.488 3.16-1.179 3.16-1.179.627 1.585.233 2.755.114 3.046.738.805 1.183 1.831 1.183 3.086 0 4.417-2.689 5.389-5.25 5.674.413.356.781 1.058.781 2.133 0 1.54-.014 2.782-.014 3.16 0 .309.208.668.792.554A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function Linkedin({ size = 16, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11H3v-11ZM9.5 9.5h3.83v1.5h.05a4.2 4.2 0 0 1 3.78-2.08c4.04 0 4.79 2.66 4.79 6.12v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.62 0-1.86 1.26-1.86 2.56v4.92h-4v-11Z" />
    </svg>
  );
}

export function XIcon({ size = 16, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}
