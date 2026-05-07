"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FilePlus, Settings, Search, Bell, ChevronDown } from "lucide-react";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/new", label: "New Request", icon: FilePlus },
  { href: "/admin", label: "Templates", icon: Settings },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-ink-700 text-paper flex-shrink-0 flex flex-col">
        <div className="px-6 py-6 border-b border-ink-500/40">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-medium tracking-tight">Cadence</span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-ink-200/70 uppercase">v2</span>
          </div>
          <div className="mt-1 text-[11px] text-ink-200/60 font-mono tracking-wide">
            Task Management
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 text-sm transition-colors rounded-sm ${
                  isActive
                    ? "bg-paper text-ink-700 font-medium"
                    : "text-ink-200 hover:bg-ink-600 hover:text-paper"
                }`}
              >
                <Icon size={16} strokeWidth={1.75} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-6 py-4 border-t border-ink-500/40">
          <div className="text-[10px] font-mono tracking-[0.15em] text-ink-200/50 uppercase mb-2">Filters</div>
          <div className="space-y-1.5">
            {["By Department", "By Case", "By Assignee"].map((f) => (
              <button key={f} className="block text-xs text-ink-200/80 hover:text-paper transition-colors">
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-ink-500/40">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-full bg-oxblood-500 grid place-items-center text-[11px] font-medium text-paper">
              SK
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate">Sona Kapoor</div>
              <div className="text-[10px] text-ink-200/60 truncate">Project Manager</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-ink-200 bg-paper/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="px-8 py-3 flex items-center gap-4">
            <div className="flex-1 max-w-xl relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" strokeWidth={1.75} />
              <input
                type="text"
                placeholder="Search requests, tasks, cases…"
                className="w-full bg-paper-deep/60 text-sm pl-9 pr-3 py-1.5 rounded-sm border border-transparent focus:border-ink-300 focus:outline-none transition-colors"
              />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-ink-400 border border-ink-200 px-1 py-0.5 rounded-sm">
                ⌘K
              </kbd>
            </div>
            <button className="text-ink-500 hover:text-ink-700 transition-colors">
              <Bell size={16} strokeWidth={1.75} />
            </button>
            <button className="flex items-center gap-1.5 text-xs text-ink-500 hover:text-ink-700 transition-colors">
              <span>Apex Logistics</span>
              <ChevronDown size={12} strokeWidth={1.75} />
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
