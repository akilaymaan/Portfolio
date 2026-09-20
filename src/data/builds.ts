export const obsiloomFlow = [
  { id: "trigger", label: "Trigger", meta: "event · webhook · schedule" },
  { id: "agent", label: "AI Agent", meta: "reasoning loop" },
  { id: "tools", label: "Tools", meta: "APIs · data · systems" },
  { id: "decision", label: "Decision", meta: "route · escalate · act" },
  { id: "action", label: "Action", meta: "execute" },
  { id: "result", label: "Business Result", meta: "outcome" },
] as const;

export const obsiloomUseCases = [
  {
    title: "Lead Qualification",
    description:
      "Inbound leads scored, enriched and routed automatically before anyone opens the inbox.",
  },
  {
    title: "Sales Automation",
    description:
      "Follow-ups, CRM hygiene and pipeline movement handled by agents instead of reminders.",
  },
  {
    title: "Customer Support",
    description:
      "Tiered response agents that resolve the routine and escalate the rest with full context.",
  },
  {
    title: "Workflow Automation",
    description:
      "Multi-step internal processes wired end to end across the tools a business already runs.",
  },
];
