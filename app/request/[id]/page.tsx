import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { StatusPill, PriorityBadge } from "@/components/Pills";
import { requests } from "@/lib/data";
import { ArrowLeft, MessageSquare, Paperclip, UserPlus, MoreHorizontal, Plus, AlertTriangle, GitBranch } from "lucide-react";

export async function generateStaticParams() {
  return requests.map((r) => ({ id: r.id }));
}

export default function RequestDetail({ params }: { params: { id: string } }) {
  const request = requests.find((r) => r.id === params.id);
  if (!request) notFound();

  const completedCount = request.subtasks.filter((t) => t.status === "complete").length;
  const totalCount = request.subtasks.length;
  const pct = (completedCount / totalCount) * 100;

  // Calculate cumulative SLA position for visualization
  let cumDays = 0;
  const totalSla = request.subtasks.reduce((sum, t) => sum + t.slaDays, 0);

  return (
    <Shell>
      <div className="max-w-[1400px]">
        {/* Top breadcrumb */}
        <div className="px-8 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-700 transition-colors"
          >
            <ArrowLeft size={12} strokeWidth={2} />
            All Requests
          </Link>
        </div>

        {/* Request header */}
        <div className="px-8 pt-4 pb-8 border-b border-ink-200 fade-up">
          <div className="flex items-start gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[11px] tracking-wider text-ink-400">{request.id}</span>
                <PriorityBadge priority={request.priority} />
                <StatusPill status={request.status} />
                {request.priority === "urgent" && (
                  <span className="flex items-center gap-1 text-[10px] font-mono tracking-wider text-oxblood-600 uppercase">
                    <AlertTriangle size={11} strokeWidth={2} />
                    SLA risk
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl font-medium tracking-tight leading-tight max-w-3xl">
                {request.title}
              </h1>
              <div className="mt-4 flex items-center gap-6 text-xs text-ink-500">
                <div>
                  <span className="text-ink-400">Template · </span>
                  <span className="font-medium">{request.template}</span>
                </div>
                <div>
                  <span className="text-ink-400">Case · </span>
                  <Link href="#" className="font-medium hover:text-oxblood-600 transition-colors">
                    {request.caseId} {request.caseName}
                  </Link>
                </div>
                <div>
                  <span className="text-ink-400">Created · </span>
                  <span>
                    {new Date(request.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric" })} by{" "}
                    {request.createdBy}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 hover:bg-paper-deep transition-colors">
                <MessageSquare size={14} strokeWidth={1.75} />
              </button>
              <button className="p-2 hover:bg-paper-deep transition-colors">
                <Paperclip size={14} strokeWidth={1.75} />
              </button>
              <button className="p-2 hover:bg-paper-deep transition-colors">
                <UserPlus size={14} strokeWidth={1.75} />
              </button>
              <button className="p-2 hover:bg-paper-deep transition-colors">
                <MoreHorizontal size={14} strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Progress meta */}
          <div className="mt-6 grid grid-cols-4 gap-px bg-ink-200 border border-ink-200">
            <div className="bg-paper p-4">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2">
                Progress
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-medium tabular">{completedCount}</span>
                <span className="text-ink-400 text-sm">of {totalCount} tasks</span>
              </div>
              <div className="mt-2 h-1 bg-ink-100 relative overflow-hidden">
                <div className="absolute inset-y-0 left-0 bg-sage-700" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <div className="bg-paper p-4">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2">
                Due Date
              </div>
              <div className="font-display text-2xl font-medium tabular">
                {new Date(request.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </div>
              <div className="text-[11px] text-ink-400 mt-1">
                {Math.ceil((new Date(request.dueDate).getTime() - new Date("2026-05-07").getTime()) / 86400000)} days
                from today
              </div>
            </div>
            <div className="bg-paper p-4">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2">
                Total SLA
              </div>
              <div className="font-display text-2xl font-medium tabular">{totalSla}</div>
              <div className="text-[11px] text-ink-400 mt-1">working days</div>
            </div>
            <div className="bg-paper p-4">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2">
                Subscribers
              </div>
              <div className="flex items-center gap-1 mt-1">
                {request.subscribers.slice(0, 4).map((s, i) => (
                  <div
                    key={s}
                    className="h-7 w-7 rounded-full bg-ink-200 grid place-items-center text-[10px] font-medium text-ink-700 border-2 border-paper -ml-1.5 first:ml-0"
                  >
                    {s.split(" ").map((p) => p[0]).join("").replace(".", "")}
                  </div>
                ))}
                {request.subscribers.length > 4 && (
                  <div className="text-[11px] text-ink-400 ml-2">+{request.subscribers.length - 4}</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-3 gap-10 px-8 py-8">
          {/* Subtasks - 2 cols */}
          <section className="col-span-2 fade-up" style={{ animationDelay: "80ms" }}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-baseline gap-3">
                <h2 className="font-display text-2xl font-medium">Subtasks</h2>
                <span className="text-[11px] font-mono tracking-wider text-ink-400 uppercase">
                  Hierarchical · auto-scheduled
                </span>
              </div>
              <button className="flex items-center gap-1.5 text-xs text-ink-500 hover:text-oxblood-600 transition-colors border border-ink-200 hover:border-oxblood-300 px-3 py-1.5">
                <Plus size={12} strokeWidth={2} />
                Add subtask
              </button>
            </div>

            {/* SLA timeline ribbon */}
            <div className="mb-6 bg-paper-deep/50 p-4 border border-ink-200">
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.15em] text-ink-400 uppercase mb-3">
                <GitBranch size={11} strokeWidth={1.75} />
                SLA Timeline · working backward from {new Date(request.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </div>
              <div className="flex items-stretch gap-px h-8">
                {request.subtasks.map((task, i) => {
                  const widthPct = (task.slaDays / totalSla) * 100;
                  const colorMap = {
                    complete: "bg-sage-700",
                    in_progress: "bg-amber-500",
                    blocked: "bg-oxblood-500",
                    review: "bg-sage-500",
                    not_started: "bg-ink-200",
                  };
                  return (
                    <div
                      key={task.id}
                      className={`relative ${colorMap[task.status]} group cursor-pointer hover:brightness-110 transition-all`}
                      style={{ width: `${widthPct}%` }}
                      title={`${task.name} · ${task.slaDays}d`}
                    >
                      <div className="absolute -bottom-5 left-0 text-[9px] font-mono text-ink-400 whitespace-nowrap">
                        {task.slaDays}d
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-7 flex items-center gap-4 text-[10px] font-mono text-ink-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-sage-700" />
                  Complete
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-amber-500" />
                  In progress
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-oxblood-500" />
                  Blocked
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-sage-500" />
                  Review
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-ink-200" />
                  Not started
                </span>
              </div>
            </div>

            {/* Subtask list */}
            <div className="border-t border-ink-200">
              {request.subtasks.map((task, i) => {
                const isLast = i === request.subtasks.length - 1;
                return (
                  <div
                    key={task.id}
                    className={`relative grid grid-cols-[auto_1fr_auto_auto] gap-4 items-start py-4 border-b border-ink-200 group hover:bg-paper-deep/30 -mx-3 px-3 transition-colors ${
                      task.status === "blocked" ? "bg-oxblood-50/30" : ""
                    }`}
                  >
                    {/* Step indicator with line */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`relative h-6 w-6 rounded-full grid place-items-center font-mono text-[10px] font-medium z-10 ${
                          task.status === "complete"
                            ? "bg-sage-700 text-paper"
                            : task.status === "in_progress"
                              ? "bg-amber-500 text-paper"
                              : task.status === "blocked"
                                ? "bg-oxblood-500 text-paper"
                                : task.status === "review"
                                  ? "bg-sage-500 text-paper"
                                  : "bg-paper border border-ink-300 text-ink-400"
                        }`}
                      >
                        {task.status === "complete" ? "✓" : i + 1}
                      </div>
                      {!isLast && (
                        <div className="absolute top-7 left-[33px] w-px bg-ink-200 bottom-0 -mb-px" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-medium">{task.name}</h3>
                        {task.dependsOn && (
                          <span className="text-[10px] font-mono text-ink-400 tracking-wider">
                            ← AFTER STEP {request.subtasks.findIndex((t) => t.id === task.dependsOn![0]) + 1}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-ink-500">
                        <span className="flex items-center gap-1.5">
                          <span className="h-4 w-4 rounded-full bg-ink-200 grid place-items-center text-[8px] font-medium text-ink-700">
                            {task.assignee === "Unassigned"
                              ? "?"
                              : task.assignee.split(" ").map((p) => p[0]).join("").replace(".", "")}
                          </span>
                          {task.assignee}
                        </span>
                        <span className="text-ink-200">·</span>
                        <span>{task.team}</span>
                        <span className="text-ink-200">·</span>
                        <span className="font-mono">{task.slaDays}d SLA</span>
                      </div>
                      {task.status === "blocked" && (
                        <div className="mt-2 text-[11px] text-oxblood-600 bg-oxblood-50 px-2 py-1 inline-block">
                          Blocked: awaiting counsel review · 3 days overdue
                        </div>
                      )}
                    </div>

                    {/* Status */}
                    <div className="flex flex-col items-end gap-1.5">
                      <StatusPill status={task.status} />
                    </div>

                    {/* Due date */}
                    <div className="text-right">
                      <div className="text-xs font-medium tabular">
                        {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                      <div className="text-[10px] font-mono text-ink-400 tracking-wider uppercase">due</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Activity panel */}
          <aside className="space-y-8 fade-up" style={{ animationDelay: "140ms" }}>
            <section>
              <h3 className="font-display text-xl font-medium mb-4 pb-3 border-b border-ink-300">
                Activity
              </h3>
              <div className="space-y-4">
                {[
                  { actor: "M. Chen", action: "completed", target: "Supply Content", time: "2 days ago", color: "sage-700" },
                  { actor: "You", action: "added subscriber", target: "A. Diaz", time: "3 days ago", color: "ink-400" },
                  { actor: "J. Okafor", action: "started", target: "Develop Site", time: "3 days ago", color: "amber-500" },
                  { actor: "You", action: "created request", target: "from template", time: "9 days ago", color: "ink-400" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className={`mt-1.5 h-1.5 w-1.5 rounded-full bg-${item.color} flex-shrink-0`} />
                    <div className="text-xs flex-1">
                      <span className="font-medium">{item.actor}</span>{" "}
                      <span className="text-ink-500">{item.action}</span>{" "}
                      <span className="font-medium">{item.target}</span>
                      <div className="text-[10px] font-mono text-ink-400 mt-0.5 tracking-wide">
                        {item.time.toUpperCase()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="font-display text-xl font-medium mb-4 pb-3 border-b border-ink-300">
                Form Data
              </h3>
              <dl className="space-y-3 text-xs">
                {[
                  ["Site URL", "apex-settlement.com"],
                  ["Notice languages", "EN, ES"],
                  ["Claim form type", "Online + paper"],
                  ["Estimated class size", "~24,500"],
                  ["Counsel firm", "Brennan & Park LLP"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-ink-400">{k}</dt>
                    <dd className="font-medium text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <button className="mt-4 text-[11px] font-mono tracking-wider text-oxblood-600 hover:text-oxblood-700 uppercase">
                Edit form →
              </button>
            </section>
          </aside>
        </div>
      </div>
    </Shell>
  );
}
