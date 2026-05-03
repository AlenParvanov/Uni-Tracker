"use client";
import { useUniStore } from "@/lib/store";
import { Card } from "@/components/Card";
import { fmtDate } from "@/lib/format";
import type { UniEvent } from "@/lib/types";
import { compareAsc, parseISO } from "date-fns";

const CATEGORY_COLORS: Record<string, string> = {
  vorlesung: "bg-info/20 text-info border-info/40",
  uebung: "bg-accent/20 text-accent border-accent/40",
  test: "bg-warn/20 text-warn border-warn/40",
  pruefung: "bg-bad/20 text-bad border-bad/40",
  retake: "bg-warn/15 text-warn border-warn/30",
  deadline: "bg-bad/15 text-bad border-bad/30",
  anmeldefrist: "bg-accent/15 text-accent border-accent/30",
  sonstiges: "bg-panel2 text-muted border-border",
};

export function CalendarTab({ courseId }: { courseId: string }) {
  const { events, updateEvent, courses } = useUniStore();
  const course = courses.find((c) => c.id === courseId);

  const list = events
    .filter((e) => e.courseId === courseId)
    .sort((a, b) => compareAsc(parseISO(a.date), parseISO(b.date)));

  return (
    <Card title={`Termine — ${course?.name || ""} (${list.length})`}>
      {list.length === 0 ? (
        <p className="text-sm text-muted">Keine Termine hinterlegt.</p>
      ) : (
        <ul className="space-y-2">
          {list.map((e) => (
            <li
              key={e.id}
              className="flex items-center justify-between gap-3 bg-panel2 border border-border rounded-lg px-3 py-2.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={e.done || false}
                  onChange={(ev) =>
                    updateEvent(e.id, { done: ev.target.checked })
                  }
                  className="accent-accent shrink-0"
                />
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] border ${
                    CATEGORY_COLORS[e.category] || CATEGORY_COLORS.sonstiges
                  } shrink-0`}
                >
                  {e.category}
                </span>
                <span
                  className={`min-w-0 truncate ${
                    e.done ? "line-through text-muted" : ""
                  }`}
                >
                  {e.title}
                </span>
              </div>
              <div className="text-xs text-muted whitespace-nowrap">
                {fmtDate(e.date)}
                {e.startTime ? ` · ${e.startTime}` : ""}
                {e.location ? ` · ${e.location}` : ""}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
