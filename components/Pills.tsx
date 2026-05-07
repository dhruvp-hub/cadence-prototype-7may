import type { TaskStatus } from "@/lib/data";

export function StatusPill({ status, size = "sm" }: { status: TaskStatus; size?: "sm" | "md" }) {
  const config = {
    not_started: { label: "Not started", dot: "bg-ink-300", text: "text-ink-500", bg: "bg-ink-100" },
    in_progress: { label: "In progress", dot: "bg-amber-500", text: "text-amber-500", bg: "bg-amber-100" },
    blocked: { label: "Blocked", dot: "bg-oxblood-500", text: "text-oxblood-500", bg: "bg-oxblood-50" },
    review: { label: "In review", dot: "bg-sage-500", text: "text-sage-700", bg: "bg-sage-100" },
    complete: { label: "Complete", dot: "bg-sage-700", text: "text-sage-700", bg: "bg-sage-100" },
  }[status];

  const sizing = size === "sm" ? "text-[11px] px-2 py-0.5" : "text-xs px-2.5 py-1";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide ${sizing} ${config.bg} ${config.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: "low" | "medium" | "high" | "urgent" }) {
  const config = {
    low: { label: "LOW", color: "text-ink-400 border-ink-200" },
    medium: { label: "MED", color: "text-amber-500 border-amber-300" },
    high: { label: "HIGH", color: "text-oxblood-500 border-oxblood-200" },
    urgent: { label: "URGENT", color: "text-paper bg-oxblood-600 border-oxblood-600" },
  }[priority];

  return (
    <span className={`inline-flex items-center font-mono text-[10px] tracking-[0.15em] px-1.5 py-0.5 border ${config.color}`}>
      {config.label}
    </span>
  );
}
