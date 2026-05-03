"use client";
import { useState, useMemo } from "react";
import { useUniStore } from "@/lib/store";
import { Card } from "@/components/Card";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  parseISO,
  addMonths,
  subMonths,
  compareAsc,
} from "date-fns";
import { de } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import Link from "next/link";
import type { EventCategory } from "@/lib/types";

const CATEGORY_COLORS: Record<EventCategory, string> = {
  vorlesung: "bg-info/30 text-info",
  uebung: "bg-accent/30 text-accent",
  test: "bg-warn/30 text-warn",
  pruefung: "bg-bad/30 text-bad",
  retake: "bg-warn/20 text-warn",
  deadline: "bg-bad/20 text-bad",
  anmeldefrist: "bg-accent/20 text-accent",
  sonstiges: "bg-panel2 text-muted",
};

const CATEGORY_LIST: EventCategory[] = [
  "vorlesung",
  "uebung",
  "test",
  "pruefung",
  "retake",
  "deadline",
  "anmeldefrist",
  "sonstiges",
];

export default function CalendarPage() {
  const { events, courses } = useUniStore();
  const [month, setMonth] = useState(new Date());
  const [filterCourse, setFilterCourse] = useState<string>("");
  const [filterCategories, setFilterCategories] = useState<Set<EventCategory>>(
    new Set(CATEGORY_LIST)
  );

  const filtered = useMemo(
    () =>
      events.filter(
        (e) =>
          (!filterCourse || e.courseId === filterCourse) &&
          filterCategories.has(e.category)
      ),
    [events, filterCourse, filterCategories]
  );

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { locale: de });
    const end = endOfWeek(endOfMonth(month), { locale: de });
    return eachDayOfInterval({ start, end });
  }, [month]);

  const eventsByDay = useMemo(() => {
    const m = new Map<string, typeof events>();
    for (const e of filtered) {
      const key = e.date.slice(0, 10);
      const cur = m.get(key) || [];
      cur.push(e);
      m.set(key, cur);
    }
    return m;
  }, [filtered]);

  const upcomingList = filtered
    .filter((e) => parseISO(e.date) >= new Date())
    .sort((a, b) => compareAsc(parseISO(a.date), parseISO(b.date)))
    .slice(0, 25);

  function toggleCategory(c: EventCategory) {
    const ns = new Set(filterCategories);
    if (ns.has(c)) ns.delete(c);
    else ns.add(c);
    setFilterCategories(ns);
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Kalender</h1>
        <p className="text-sm text-muted mt-1">
          Alle Termine, Deadlines, Tests und Prüfungen.
        </p>
      </header>

      {/* Filter row */}
      <Card>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted uppercase tracking-wider">
              Lehrveranstaltung
            </span>
            <select
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
            >
              <option value="">Alle</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.lvNumber} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted uppercase tracking-wider mr-1">
              Kategorien
            </span>
            {CATEGORY_LIST.map((c) => {
              const active = filterCategories.has(c);
              return (
                <button
                  key={c}
                  onClick={() => toggleCategory(c)}
                  className={clsx(
                    "px-2 py-1 rounded-full text-[11px] border transition-colors",
                    active
                      ? CATEGORY_COLORS[c] + " border-current"
                      : "text-muted border-border hover:bg-panel2"
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Calendar grid */}
      <Card
        title={format(month, "MMMM yyyy", { locale: de })}
        action={
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMonth(subMonths(month, 1))}
              className="p-1.5 rounded hover:bg-panel2"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={() => setMonth(new Date())}
              className="text-xs text-muted hover:text-text px-2 py-1"
            >
              Heute
            </button>
            <button
              onClick={() => setMonth(addMonths(month, 1))}
              className="p-1.5 rounded hover:bg-panel2"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-7 gap-1 text-[11px] text-muted mb-2 px-1">
          {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => {
            const isToday = isSameDay(day, new Date());
            const inMonth = isSameMonth(day, month);
            const dayKey = format(day, "yyyy-MM-dd");
            const dayEvents = eventsByDay.get(dayKey) || [];
            return (
              <div
                key={dayKey}
                className={clsx(
                  "border border-border rounded-lg p-1.5 min-h-[80px] flex flex-col gap-1",
                  inMonth ? "bg-panel" : "bg-panel/40 text-muted/60",
                  isToday && "ring-1 ring-accent/60 border-accent/40"
                )}
              >
                <div
                  className={clsx(
                    "text-[11px] font-medium",
                    isToday ? "text-accent" : ""
                  )}
                >
                  {format(day, "d")}
                </div>
                {dayEvents.slice(0, 3).map((e) => (
                  <Link
                    key={e.id}
                    href={
                      e.courseId
                        ? `/courses/${encodeURIComponent(e.courseId)}?tab=kalender`
                        : "#"
                    }
                    className={clsx(
                      "truncate px-1.5 py-0.5 rounded text-[10px]",
                      CATEGORY_COLORS[e.category]
                    )}
                    title={e.title}
                  >
                    {e.startTime ? `${e.startTime} ` : ""}
                    {e.title}
                  </Link>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-[10px] text-muted">
                    +{dayEvents.length - 3} mehr
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* List view */}
      <Card title={`Kommende Termine (${upcomingList.length})`}>
        {upcomingList.length === 0 ? (
          <p className="text-sm text-muted">Keine bevorstehenden Termine.</p>
        ) : (
          <ul className="divide-y divide-border/60">
            {upcomingList.map((e) => {
              const c = courses.find((c) => c.id === e.courseId);
              return (
                <li
                  key={e.id}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={clsx(
                        "px-2 py-0.5 rounded-full text-[11px] shrink-0",
                        CATEGORY_COLORS[e.category]
                      )}
                    >
                      {e.category}
                    </span>
                    {c && (
                      <Link
                        href={`/courses/${encodeURIComponent(c.id)}`}
                        className="font-mono text-[11px] text-muted hover:text-accent shrink-0"
                      >
                        {c.lvNumber}
                      </Link>
                    )}
                    <span className="truncate">{e.title}</span>
                  </div>
                  <div className="text-xs text-muted whitespace-nowrap">
                    {format(parseISO(e.date), "EEE dd.MM.yyyy", { locale: de })}
                    {e.startTime ? ` · ${e.startTime}` : ""}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
