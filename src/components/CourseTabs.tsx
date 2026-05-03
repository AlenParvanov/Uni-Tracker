"use client";
import clsx from "clsx";
import {
  BookOpen,
  ClipboardList,
  GraduationCap,
  ListChecks,
  Calculator,
  Calendar,
  Link as LinkIcon,
} from "lucide-react";

const TABS = [
  { id: "uebersicht", label: "Übersicht", icon: BookOpen },
  { id: "abgaben", label: "Abgaben", icon: ClipboardList },
  { id: "tests", label: "Tests / Prüfungen", icon: GraduationCap },
  { id: "notenskala", label: "Notenskala", icon: ListChecks },
  { id: "rechner", label: "Punkte-Rechner", icon: Calculator },
  { id: "kalender", label: "Kalender", icon: Calendar },
  { id: "quellen", label: "Quellen", icon: LinkIcon },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function CourseTabs({
  current,
  onChange,
}: {
  current: TabId;
  onChange: (t: TabId) => void;
}) {
  return (
    <div className="border-b border-border flex gap-1 overflow-x-auto -mx-1 px-1">
      {TABS.map(({ id, label, icon: Icon }) => {
        const active = current === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={clsx(
              "flex items-center gap-2 px-4 py-2.5 text-sm whitespace-nowrap border-b-2 transition-colors",
              active
                ? "border-accent text-accent"
                : "border-transparent text-muted hover:text-text"
            )}
          >
            <Icon size={14} /> {label}
          </button>
        );
      })}
    </div>
  );
}
