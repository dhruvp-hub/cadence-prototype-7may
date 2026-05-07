"use client";

import { useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";
import { templates } from "@/lib/data";
import { ArrowLeft, Search, Check, Calendar, AlertCircle } from "lucide-react";

export default function NewRequest() {
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState<string>("medium");
  const [dueDate, setDueDate] = useState("2026-05-21");

  const filtered = templates.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase()),
  );
  const grouped = filtered.reduce<Record<string, typeof templates>>((acc, t) => {
    if (!acc[t.category]) acc[t.category] = [];
    acc[t.category].push(t);
    return acc;
  }, {});

  const selected = templates.find((t) => t.id === selectedTemplate);

  return (
    <Shell>
      <div className="max-w-[1100px] px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-700 transition-colors mb-6"
        >
          <ArrowLeft size={12} strokeWidth={2} />
          Cancel
        </Link>

        <div className="fade-up mb-8">
          <div className="font-mono text-[11px] tracking-[0.2em] text-ink-400 uppercase mb-2">
            Step {step} of 4
          </div>
          <h1 className="font-display text-4xl font-medium tracking-tight">
            {step === 1 && "Choose a template."}
            {step === 2 && "Set request details."}
            {step === 3 && "Review subtasks."}
            {step === 4 && "Confirm and create."}
          </h1>
          <p className="mt-2 text-ink-500 text-sm max-w-2xl">
            {step === 1 && "43 templates spanning all operational teams. Each carries a default subtask hierarchy and SLA configuration that can be adjusted per case."}
            {step === 2 && "Configure who, when, and how this request is prioritized. SLAs will be auto-calculated working backward from the due date."}
            {step === 3 && "These subtasks will be created automatically. Add, remove, or modify before submission."}
            {step === 4 && "Final review before this request is created and assignees are notified."}
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-3 mb-10 fade-up" style={{ animationDelay: "60ms" }}>
          {["Template", "Details", "Subtasks", "Review"].map((label, i) => {
            const stepNum = i + 1;
            const active = stepNum === step;
            const done = stepNum < step;
            return (
              <div key={label} className="flex items-center gap-3">
                <div
                  className={`h-7 w-7 rounded-full grid place-items-center text-[11px] font-mono font-medium transition-all ${
                    done
                      ? "bg-sage-700 text-paper"
                      : active
                        ? "bg-ink-700 text-paper"
                        : "bg-paper-deep text-ink-400 border border-ink-200"
                  }`}
                >
                  {done ? <Check size={12} strokeWidth={2.5} /> : stepNum}
                </div>
                <span
                  className={`text-xs font-medium tracking-wide ${
                    active || done ? "text-ink-700" : "text-ink-400"
                  }`}
                >
                  {label}
                </span>
                {i < 3 && <div className={`h-px w-12 ${done ? "bg-sage-700" : "bg-ink-200"}`} />}
              </div>
            );
          })}
        </div>

        {/* Step content */}
        <div className="fade-up" style={{ animationDelay: "120ms" }}>
          {step === 1 && (
            <>
              <div className="relative mb-6 max-w-md">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" strokeWidth={1.75} />
                <input
                  type="text"
                  placeholder="Search 43 templates…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-paper-deep/60 text-sm pl-9 pr-3 py-2 rounded-sm border border-ink-200 focus:border-ink-500 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-8">
                {Object.entries(grouped).map(([category, items]) => (
                  <div key={category}>
                    <div className="flex items-baseline justify-between mb-3 pb-2 border-b border-ink-300">
                      <h3 className="font-display text-base font-medium">{category}</h3>
                      <span className="text-[10px] font-mono tracking-wider text-ink-400 uppercase">
                        {items.length} template{items.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {items.map((t) => {
                        const isSelected = selectedTemplate === t.id;
                        return (
                          <button
                            key={t.id}
                            onClick={() => setSelectedTemplate(t.id)}
                            className={`text-left p-4 transition-all ${
                              isSelected
                                ? "bg-ink-700 text-paper"
                                : "bg-paper-deep/40 hover:bg-paper-deep border border-transparent hover:border-ink-300"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <h4 className="font-display text-base font-medium leading-tight">{t.name}</h4>
                              {isSelected && (
                                <div className="h-5 w-5 rounded-full bg-paper grid place-items-center flex-shrink-0">
                                  <Check size={11} strokeWidth={2.5} className="text-ink-700" />
                                </div>
                              )}
                            </div>
                            <p className={`text-[11px] leading-relaxed mb-3 ${isSelected ? "text-ink-200" : "text-ink-500"}`}>
                              {t.description}
                            </p>
                            <div className="flex items-center gap-3 text-[10px] font-mono tracking-wider uppercase">
                              <span className={isSelected ? "text-ink-200" : "text-ink-400"}>
                                {t.defaultSubtasks.length} subtasks
                              </span>
                              <span className={isSelected ? "text-ink-300" : "text-ink-200"}>·</span>
                              <span className={isSelected ? "text-ink-200" : "text-ink-400"}>
                                {t.totalSlaDays}d SLA
                              </span>
                              <span className={isSelected ? "text-ink-300" : "text-ink-200"}>·</span>
                              <span className={isSelected ? "text-ink-200" : "text-ink-400"}>
                                {t.usageCount}× used
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {step === 2 && selected && (
            <div className="grid grid-cols-2 gap-12 max-w-4xl">
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2 block">
                    Case
                  </label>
                  <select className="w-full bg-paper-deep/60 text-sm px-3 py-2.5 border border-ink-200 focus:border-ink-500 focus:outline-none">
                    <option>C-21947 — In re Apex Logistics Wage & Hour</option>
                    <option>C-21988 — Cordova Foods PAGA Action</option>
                    <option>C-21902 — Greenfield Securities Class Action</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2 block">
                    Request Title
                  </label>
                  <input
                    type="text"
                    defaultValue={`${selected.name} — In re Apex Logistics`}
                    className="w-full bg-paper-deep/60 text-sm px-3 py-2.5 border border-ink-200 focus:border-ink-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2 block">
                    Priority
                  </label>
                  <div className="grid grid-cols-4 gap-px bg-ink-200 border border-ink-200">
                    {(["low", "medium", "high", "urgent"] as const).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPriority(p)}
                        className={`bg-paper py-2.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                          priority === p
                            ? p === "urgent"
                              ? "!bg-oxblood-600 text-paper"
                              : "!bg-ink-700 text-paper"
                            : "hover:bg-paper-deep"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-2 block">
                    Due Date
                  </label>
                  <div className="relative">
                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" strokeWidth={1.75} />
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full bg-paper-deep/60 text-sm pl-9 pr-3 py-2.5 border border-ink-200 focus:border-ink-500 focus:outline-none"
                    />
                  </div>
                  <div className="mt-2 text-[11px] text-ink-400 flex items-center gap-1.5">
                    <AlertCircle size={11} strokeWidth={1.75} />
                    Subtask deadlines will be auto-calculated working backward from this date.
                  </div>
                </div>
              </div>

              {/* Form.io dynamic fields */}
              <div className="bg-paper-deep/40 p-6 border border-ink-200">
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className="font-display text-lg font-medium">Template Fields</h3>
                  <span className="text-[10px] font-mono tracking-wider text-ink-400 uppercase">
                    via Form.io
                  </span>
                </div>
                <p className="text-[11px] text-ink-500 mb-5">
                  Dynamic fields configured for the {selected.name} template.
                </p>
                <div className="space-y-4">
                  {selected.id === "tpl-website" && (
                    <>
                      <Field label="Site URL" placeholder="apex-settlement.com" />
                      <Field label="Languages" placeholder="EN, ES" />
                      <Field label="Claim form type" placeholder="Online + paper" />
                      <Field label="Estimated class size" placeholder="~24,500" />
                      <Field label="Counsel firm" placeholder="Brennan & Park LLP" disabled value="Auto-filled from case" />
                    </>
                  )}
                  {selected.id !== "tpl-website" && (
                    <>
                      <Field label="Quantity / volume" placeholder="Enter…" />
                      <Field label="Special instructions" placeholder="Optional notes…" />
                      <Field label="Reference docs" placeholder="Drag to upload" />
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 3 && selected && (
            <div>
              <div className="bg-paper-deep/50 border border-ink-200 p-4 mb-6 flex items-start gap-3">
                <AlertCircle size={14} className="text-amber-500 mt-0.5 flex-shrink-0" strokeWidth={1.75} />
                <div className="text-xs">
                  <span className="font-medium">Auto-scheduled. </span>
                  <span className="text-ink-500">
                    Each subtask's due date is computed working backward from {new Date(dueDate).toLocaleDateString("en-US", { month: "long", day: "numeric" })}, using the template's SLA. Adjust assignees and add custom subtasks as needed.
                  </span>
                </div>
              </div>

              <div className="border-t border-ink-200">
                {selected.defaultSubtasks.map((st, i) => {
                  const cumDays = selected.defaultSubtasks.slice(0, i + 1).reduce((s, t) => s + t.slaDays, 0);
                  const totalDays = selected.totalSlaDays;
                  const taskDueDate = new Date(dueDate);
                  taskDueDate.setDate(taskDueDate.getDate() - (totalDays - cumDays));
                  return (
                    <div
                      key={i}
                      className="grid grid-cols-[auto_1fr_auto_auto] gap-4 items-center py-4 border-b border-ink-200 group hover:bg-paper-deep/30 -mx-3 px-3 transition-colors"
                    >
                      <div className="h-6 w-6 rounded-full bg-paper border border-ink-300 grid place-items-center font-mono text-[10px] font-medium text-ink-400">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">{st.name}</h4>
                        <div className="text-[11px] text-ink-500 mt-0.5">
                          {st.team} · {st.slaDays}d SLA
                        </div>
                      </div>
                      <select className="bg-paper-deep/60 text-xs px-2.5 py-1.5 border border-ink-200 focus:border-ink-500 focus:outline-none">
                        <option>Assign to team</option>
                        <option>M. Chen</option>
                        <option>J. Okafor</option>
                        <option>R. Patel</option>
                      </select>
                      <div className="text-right min-w-[80px]">
                        <div className="text-xs font-medium tabular">
                          {taskDueDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </div>
                        <div className="text-[10px] font-mono text-ink-400 tracking-wider uppercase">
                          due
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button className="mt-4 flex items-center gap-1.5 text-xs text-oxblood-600 hover:text-oxblood-700 transition-colors">
                + Add custom subtask
              </button>
            </div>
          )}

          {step === 4 && selected && (
            <div className="grid grid-cols-2 gap-10 max-w-4xl">
              <div className="space-y-6">
                <ReviewBlock label="Template" value={selected.name} sub={selected.category} />
                <ReviewBlock label="Case" value="C-21947" sub="In re Apex Logistics Wage & Hour" />
                <ReviewBlock
                  label="Priority"
                  value={priority.toUpperCase()}
                  sub={priority === "urgent" ? "Will trigger immediate notifications" : "Standard notification cadence"}
                />
                <ReviewBlock
                  label="Due Date"
                  value={new Date(dueDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  sub={`${selected.totalSlaDays} working days from request creation`}
                />
              </div>
              <div className="bg-ink-700 text-paper p-6">
                <div className="text-[10px] font-mono tracking-[0.18em] text-ink-200/70 uppercase mb-3">
                  Will create
                </div>
                <div className="font-display text-3xl font-medium leading-tight mb-4">
                  1 request · {selected.defaultSubtasks.length} subtasks
                </div>
                <div className="space-y-2 mb-6">
                  {selected.defaultSubtasks.map((st, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-ink-100">
                      <span className="font-mono text-ink-200/60 w-4">{i + 1}</span>
                      <span>{st.name}</span>
                    </div>
                  ))}
                </div>
                <div className="text-[11px] text-ink-200/70 border-t border-ink-500/40 pt-3">
                  Notifications will be sent to assigned team leads and subscribers will be alerted on each status change.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="mt-10 pt-6 border-t border-ink-200 flex items-center justify-between fade-up" style={{ animationDelay: "180ms" }}>
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="text-xs text-ink-500 hover:text-ink-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Back
          </button>
          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={step === 1 && !selectedTemplate}
              className="bg-ink-700 text-paper px-5 py-2.5 text-sm font-medium hover:bg-oxblood-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Continue →
            </button>
          ) : (
            <Link
              href="/"
              className="bg-oxblood-600 text-paper px-5 py-2.5 text-sm font-medium hover:bg-oxblood-700 transition-colors"
            >
              Create Request
            </Link>
          )}
        </div>
      </div>
    </Shell>
  );
}

function Field({ label, placeholder, disabled, value }: { label: string; placeholder?: string; disabled?: boolean; value?: string }) {
  return (
    <div>
      <label className="text-[10px] font-mono tracking-[0.15em] text-ink-400 uppercase mb-1.5 block">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        defaultValue={value}
        disabled={disabled}
        className={`w-full text-xs px-2.5 py-2 border border-ink-200 focus:outline-none transition-colors ${
          disabled ? "bg-ink-100 text-ink-400" : "bg-paper focus:border-ink-500"
        }`}
      />
    </div>
  );
}

function ReviewBlock({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="border-b border-ink-200 pb-4">
      <div className="text-[10px] font-mono tracking-[0.18em] text-ink-400 uppercase mb-1.5">{label}</div>
      <div className="font-display text-xl font-medium">{value}</div>
      <div className="text-xs text-ink-500 mt-0.5">{sub}</div>
    </div>
  );
}
