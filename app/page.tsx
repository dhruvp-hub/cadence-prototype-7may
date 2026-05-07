import Link from "next/link";
import Shell from "@/components/Shell";
import { StatusPill, PriorityBadge } from "@/components/Pills";
import { requests, myOpenTasks } from "@/lib/data";
import { ArrowUpRight, Plus, AlertTriangle } from "lucide-react";

export default function Dashboard() {
  const myRequests = requests.filter((r) => r.createdBy === "You" && r.status !== "complete");
  const subscribedRequests = requests.filter((r) => r.subscribers.includes("You") && r.createdBy !== "You");

  const stats = [
    { label: "Open Requests", value: myRequests.length, sub: "created by you" },
    { label: "Open Tasks", value: myOpenTasks.length, sub: "assigned to you" },
    { label: "At Risk", value: 2, sub: "SLA within 48h" },
    { label: "Subscribed", value: subscribedRequests.length, sub: "watching" },
  ];

  return (
    <Shell>
      <div className="px-8 py-8 max-w-[1400px]">
        {/* Header */}
        <div className="fade-up flex items-end justify-between mb-10">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-ink-400 uppercase mb-2">
              Thursday · May 7, 2026
            </div>
            <h1 className="font-display text-5xl font-medium tracking-tight leading-none">
              Good morning, <em className="text-oxblood-600 not-italic font-light italic">Sona</em>.
            </h1>
            <p className="mt-3 text-ink-500 text-sm max-w-xl">
              You have <span className="text-ink-700 font-medium">3 tasks due this week</span> and one disbursement wave
              flagged urgent. Two requests are waiting on counsel approval.
            </p>
          </div>
          <Link
            href="/new"
            className="group flex items-center gap-2 bg-ink-700 text-paper px-4 py-2.5 text-sm font-medium hover:bg-oxblood-600 transition-colors"
          >
            <Plus size={14} strokeWidth={2} />
            New Request
          </Link>
        </div>

        {/* Stats strip */}
        <div className="fade-up grid grid-cols-4 gap-px bg-ink-200 border border-ink-200 mb-12" style={{ animationDelay: "60ms" }}>
          {stats.map((s) => (
            <div key={s.label} className="bg-paper p-5">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-3">
                {s.label}
              </div>
              <div className="flex items-baseline gap-2">
                <div className="font-display text-4xl font-medium tabular leading-none">{s.value}</div>
                <div className="text-[11px] text-ink-400">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-3 gap-10">
          {/* My open requests - 2 cols */}
          <section className="col-span-2 fade-up" style={{ animationDelay: "120ms" }}>
            <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-ink-300">
              <h2 className="font-display text-xl font-medium">My Open Requests</h2>
              <span className="text-[11px] font-mono tracking-wider text-ink-400 uppercase">
                {myRequests.length} active
              </span>
            </div>
            <div className="divide-rule">
              {myRequests.map((r) => {
                const completedTasks = r.subtasks.filter((t) => t.status === "complete").length;
                const totalTasks = r.subtasks.length;
                const pct = (completedTasks / totalTasks) * 100;
                return (
                  <Link
                    key={r.id}
                    href={`/request/${r.id}`}
                    className="group block py-4 hover:bg-paper-deep/40 -mx-3 px-3 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-mono text-[10px] tracking-wider text-ink-400">{r.id}</span>
                          <PriorityBadge priority={r.priority} />
                          {r.priority === "urgent" && (
                            <AlertTriangle size={11} className="text-oxblood-600" strokeWidth={2} />
                          )}
                        </div>
                        <h3 className="text-sm font-medium leading-snug group-hover:text-oxblood-600 transition-colors">
                          {r.title}
                        </h3>
                        <div className="mt-1.5 text-[11px] text-ink-400 flex items-center gap-2">
                          <span>{r.template}</span>
                          <span className="text-ink-200">·</span>
                          <span>{r.caseName}</span>
                        </div>
                        {/* Progress */}
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex-1 h-1 bg-ink-100 relative overflow-hidden">
                            <div
                              className="absolute inset-y-0 left-0 bg-ink-700 transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-mono tabular text-ink-400 whitespace-nowrap">
                            {completedTasks}/{totalTasks} TASKS
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <StatusPill status={r.status} />
                        <div className="text-[10px] font-mono text-ink-400 tabular">
                          DUE {new Date(r.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase()}
                        </div>
                      </div>
                      <ArrowUpRight size={14} className="text-ink-300 group-hover:text-ink-700 transition-colors mt-1" strokeWidth={1.5} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Right rail */}
          <aside className="space-y-10">
            {/* My open tasks */}
            <section className="fade-up" style={{ animationDelay: "180ms" }}>
              <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-ink-300">
                <h2 className="font-display text-xl font-medium">My Open Tasks</h2>
              </div>
              <div className="space-y-3">
                {myOpenTasks.map((t) => (
                  <Link
                    key={t.requestId + t.taskName}
                    href={`/request/${t.requestId}`}
                    className="group block bg-paper-deep/50 p-3 hover:bg-paper-deep transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <span className="text-xs font-medium leading-tight">{t.taskName}</span>
                      <PriorityBadge priority={t.priority} />
                    </div>
                    <div className="text-[11px] text-ink-400 leading-tight line-clamp-1">
                      {t.requestTitle}
                    </div>
                    <div className="mt-2 text-[10px] font-mono text-ink-500 tabular tracking-wider">
                      DUE {new Date(t.dueDate).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }).toUpperCase()}
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Subscribed */}
            <section className="fade-up" style={{ animationDelay: "240ms" }}>
              <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-ink-300">
                <h2 className="font-display text-xl font-medium">Subscribed</h2>
              </div>
              <div className="divide-rule">
                {subscribedRequests.map((r) => (
                  <Link
                    key={r.id}
                    href={`/request/${r.id}`}
                    className="group block py-3"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[10px] text-ink-400">{r.id}</span>
                      <StatusPill status={r.status} />
                    </div>
                    <div className="text-xs leading-tight group-hover:text-oxblood-600 transition-colors line-clamp-2">
                      {r.title}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </Shell>
  );
}
