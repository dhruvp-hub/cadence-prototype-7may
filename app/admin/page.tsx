"use client";

import { useState } from "react";
import Shell from "@/components/Shell";
import { templates } from "@/lib/data";
import { Search, Settings, GripVertical, Plus, MoreHorizontal } from "lucide-react";

export default function AdminTemplates() {
  const [selectedId, setSelectedId] = useState(templates[0].id);
  const selected = templates.find((t) => t.id === selectedId)!;

  const grouped = templates.reduce<Record<string, typeof templates>>((acc, t) => {
    if (!acc[t.category]) acc[t.category] = [];
    acc[t.category].push(t);
    return acc;
  }, {});

  return (
    <Shell>
      <div className="grid grid-cols-[340px_1fr] min-h-[calc(100vh-49px)]">
        {/* Template list */}
        <div className="border-r border-ink-200 bg-paper-deep/30">
          <div className="px-6 pt-8 pb-6 border-b border-ink-200">
            <div className="font-mono text-[11px] tracking-[0.2em] text-ink-400 uppercase mb-2">
              Admin · Templates
            </div>
            <h1 className="font-display text-3xl font-medium tracking-tight leading-tight">
              43 Templates.
            </h1>
            <p className="mt-2 text-xs text-ink-500">
              Configure SLA, default subtasks, and assignment rules per template.
            </p>
            <div className="relative mt-4">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-400" strokeWidth={1.75} />
              <input
                type="text"
                placeholder="Search templates…"
                className="w-full bg-paper text-xs pl-8 pr-2 py-1.5 border border-ink-200 focus:border-ink-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="py-2">
            {Object.entries(grouped).map(([cat, items]) => (
              <div key={cat} className="mb-2">
                <div className="px-6 pt-3 pb-2 text-[10px] font-mono tracking-[0.15em] text-ink-400 uppercase">
                  {cat}
                </div>
                {items.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedId(t.id)}
                    className={`w-full text-left px-6 py-2 transition-colors ${
                      selectedId === t.id
                        ? "bg-paper border-l-2 border-oxblood-600"
                        : "hover:bg-paper border-l-2 border-transparent"
                    }`}
                  >
                    <div className="text-sm font-medium leading-tight">{t.name}</div>
                    <div className="text-[10px] font-mono text-ink-400 mt-0.5 tracking-wider">
                      {t.defaultSubtasks.length} STEPS · {t.totalSlaDays}D · {t.usageCount}× USED
                    </div>
                  </button>
                ))}
              </div>
            ))}
            <button className="w-full mx-6 mt-3 mb-6 flex items-center gap-2 text-xs text-oxblood-600 hover:text-oxblood-700 transition-colors py-2 border border-dashed border-ink-300 hover:border-oxblood-300 px-3 justify-center" style={{ width: "calc(100% - 3rem)" }}>
              <Plus size={12} strokeWidth={2} />
              New Template
            </button>
          </div>
        </div>

        {/* Detail editor */}
        <div className="px-10 py-8 fade-up" key={selected.id}>
          <div className="flex items-start justify-between mb-8">
            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-ink-400 uppercase mb-2">
                {selected.category}
              </div>
              <h2 className="font-display text-4xl font-medium tracking-tight leading-tight">
                {selected.name}
              </h2>
              <p className="mt-3 text-sm text-ink-500 max-w-2xl">{selected.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="text-xs px-3 py-1.5 border border-ink-200 hover:border-ink-500 transition-colors">
                Duplicate
              </button>
              <button className="bg-ink-700 text-paper px-4 py-1.5 text-xs font-medium hover:bg-oxblood-600 transition-colors">
                Save changes
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-px bg-ink-200 border border-ink-200 mb-10">
            <div className="bg-paper p-4">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2">
                Total SLA
              </div>
              <div className="font-display text-3xl font-medium tabular">{selected.totalSlaDays}</div>
              <div className="text-[11px] text-ink-400 mt-0.5">working days</div>
            </div>
            <div className="bg-paper p-4">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2">
                Default Subtasks
              </div>
              <div className="font-display text-3xl font-medium tabular">{selected.defaultSubtasks.length}</div>
              <div className="text-[11px] text-ink-400 mt-0.5">in sequence</div>
            </div>
            <div className="bg-paper p-4">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2">
                Lifetime Use
              </div>
              <div className="font-display text-3xl font-medium tabular">{selected.usageCount}</div>
              <div className="text-[11px] text-ink-400 mt-0.5">requests created</div>
            </div>
            <div className="bg-paper p-4">
              <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2">
                Avg. Cycle Time
              </div>
              <div className="font-display text-3xl font-medium tabular">{selected.totalSlaDays + 2}d</div>
              <div className="text-[11px] text-ink-400 mt-0.5">vs. {selected.totalSlaDays}d target</div>
            </div>
          </div>

          {/* Settings tabs */}
          <div className="border-b border-ink-300 flex items-center gap-6 mb-6">
            {["Subtasks & SLA", "Form Fields", "Assignment Rules", "Notifications"].map((tab, i) => (
              <button
                key={tab}
                className={`text-xs font-medium pb-2 border-b-2 transition-colors ${
                  i === 0
                    ? "border-ink-700 text-ink-700"
                    : "border-transparent text-ink-400 hover:text-ink-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Subtask editor */}
          <div>
            <div className="flex items-baseline justify-between mb-4">
              <h3 className="font-display text-xl font-medium">Default Subtask Sequence</h3>
              <span className="text-[10px] font-mono tracking-wider text-ink-400 uppercase">
                Drag to reorder · auto-scheduled
              </span>
            </div>

            <div className="border border-ink-200">
              <div className="grid grid-cols-[auto_1fr_2fr_auto_auto] gap-4 px-4 py-2 bg-paper-deep/50 border-b border-ink-200 text-[10px] font-mono tracking-[0.15em] text-ink-400 uppercase">
                <span></span>
                <span>Step</span>
                <span>Default Team</span>
                <span>SLA</span>
                <span></span>
              </div>
              {selected.defaultSubtasks.map((st, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[auto_1fr_2fr_auto_auto] gap-4 px-4 py-3 items-center border-b border-ink-200 last:border-b-0 hover:bg-paper-deep/30 group transition-colors"
                >
                  <button className="text-ink-300 hover:text-ink-500 cursor-grab">
                    <GripVertical size={14} strokeWidth={1.75} />
                  </button>
                  <div className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded-full bg-paper border border-ink-300 grid place-items-center font-mono text-[10px] font-medium text-ink-500">
                      {i + 1}
                    </span>
                    <input
                      type="text"
                      defaultValue={st.name}
                      className="bg-transparent text-sm font-medium focus:outline-none focus:bg-paper px-2 py-1 -mx-2 transition-colors"
                    />
                  </div>
                  <select className="bg-transparent text-xs px-2 py-1 -mx-2 hover:bg-paper focus:bg-paper focus:outline-none transition-colors">
                    <option>{st.team}</option>
                    <option>Project Management</option>
                    <option>Web Development</option>
                    <option>Quality Assurance</option>
                    <option>Client Services</option>
                    <option>Banking</option>
                    <option>Disbursements</option>
                  </select>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      defaultValue={st.slaDays}
                      className="w-12 bg-paper-deep/60 text-xs px-2 py-1 border border-ink-200 focus:border-ink-500 focus:outline-none tabular text-center"
                    />
                    <span className="text-[10px] font-mono text-ink-400">DAYS</span>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 text-ink-400 hover:text-ink-700 transition-all">
                    <MoreHorizontal size={14} strokeWidth={1.75} />
                  </button>
                </div>
              ))}
            </div>
            <button className="mt-4 flex items-center gap-1.5 text-xs text-oxblood-600 hover:text-oxblood-700 transition-colors">
              <Plus size={12} strokeWidth={2} />
              Add default subtask
            </button>
          </div>

          {/* SLA visualization */}
          <div className="mt-10">
            <h3 className="font-display text-xl font-medium mb-4">SLA Distribution</h3>
            <div className="bg-paper-deep/40 p-5 border border-ink-200">
              <div className="flex items-stretch gap-px h-12 mb-2">
                {selected.defaultSubtasks.map((st, i) => {
                  const widthPct = (st.slaDays / selected.totalSlaDays) * 100;
                  const colors = ["bg-ink-700", "bg-oxblood-600", "bg-amber-500", "bg-sage-500", "bg-sage-700", "bg-ink-500"];
                  return (
                    <div
                      key={i}
                      className={`relative ${colors[i % colors.length]} group cursor-pointer hover:brightness-110 transition-all`}
                      style={{ width: `${widthPct}%` }}
                    >
                      <div className="absolute -top-5 left-1 text-[9px] font-mono text-ink-400 whitespace-nowrap">
                        {i + 1}. {st.name}
                      </div>
                      <div className="absolute -bottom-5 left-1 text-[9px] font-mono text-ink-500">
                        {st.slaDays}d
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
