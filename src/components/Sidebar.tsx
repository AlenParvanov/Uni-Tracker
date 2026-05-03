"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, BookOpen, RotateCcw } from "lucide-react";
import { useUniStore } from "@/lib/store";
import clsx from "clsx";

export function Sidebar() {
  const pathname = usePathname();
  const courses = useUniStore((s) => s.courses);
  const reset = useUniStore((s) => s.resetToSeed);

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/calendar", label: "Kalender", icon: Calendar },
  ];

  return (
    <aside className="w-64 shrink-0 bg-panel border-r border-border min-h-screen px-4 py-6 sticky top-0 h-screen overflow-y-auto">
      <div className="mb-6 px-2">
        <h1 className="text-lg font-bold tracking-tight">Uni Tracker</h1>
        <p className="text-xs text-muted">Studienplan</p>
      </div>

      <nav className="space-y-1 mb-6">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                active
                  ? "bg-accent/15 text-accent"
                  : "text-text/80 hover:bg-panel2 hover:text-text"
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-2 mb-2 text-xs uppercase tracking-wider text-muted flex items-center gap-2">
        <BookOpen size={12} /> Lehrveranstaltungen
      </div>
      <nav className="space-y-0.5 mb-6">
        {courses.map((c) => {
          const href = `/courses/${encodeURIComponent(c.id)}`;
          const active = pathname === href;
          return (
            <Link
              key={c.id}
              href={href}
              className={clsx(
                "block px-3 py-1.5 rounded-md text-sm transition-colors",
                active
                  ? "bg-accent/15 text-accent"
                  : "text-text/75 hover:bg-panel2 hover:text-text"
              )}
              title={`${c.lvNumber} ${c.name}`}
            >
              <span className="font-mono text-[11px] text-muted mr-2">
                {c.lvNumber}
              </span>
              <span className="truncate">{c.name}</span>
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => {
          if (
            confirm(
              "Alle lokalen Änderungen verwerfen und Seed-Daten neu laden?"
            )
          ) {
            reset();
          }
        }}
        className="w-full flex items-center justify-center gap-2 text-xs text-muted hover:text-text px-3 py-2 rounded-md border border-border hover:bg-panel2 transition-colors"
      >
        <RotateCcw size={12} /> Daten zurücksetzen
      </button>
    </aside>
  );
}
