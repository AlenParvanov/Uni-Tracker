"use client";
import Link from "next/link";
import { useUniStore } from "@/lib/store";
import { Card, Stat, ProgressBar } from "@/components/Card";
import { StatusBadge, GradeBadge } from "@/components/Badge";
import { calculateGrade, gradeLabel } from "@/lib/grading";
import { fmtDate, fmtDateTime, fmtRelative, fmtPct, isOverdue } from "@/lib/format";
import {
  AlertTriangle,
  ChevronRight,
  Clock,
  GraduationCap,
  CalendarClock,
} from "lucide-react";
import { parseISO, isAfter, compareAsc } from "date-fns";

export default function DashboardPage() {
  const { courses, assignments, tests, gradingRules, events } = useUniStore();

  const totalEcts = courses.reduce(
    (s, c) => s + (c.ects ?? 0),
    0
  );
  const ectsUnclear = courses.some((c) => c.ectsUnclear);

  // Build per-course rollup
  const rollup = courses.map((c) => {
    const rule = gradingRules.find((r) => r.courseId === c.id);
    const calc = calculateGrade(c.id, assignments, tests, rule);
    return { course: c, rule, calc };
  });

  const gefaehrdete = rollup.filter(
    (r) =>
      r.course.status === "gefaehrdet" ||
      r.course.status === "kritisch" ||
      r.calc.worstGrade === 5
  );

  const offeneAbgaben = assignments
    .filter((a) => !a.done && !a.submitted)
    .sort((a, b) =>
      (a.deadline || "").localeCompare(b.deadline || "")
    );

  const kommendeTests = tests
    .filter(
      (t) =>
        t.date &&
        isAfter(parseISO(t.date), new Date()) &&
        t.status !== "bewertet"
    )
    .sort((a, b) => compareAsc(parseISO(a.date!), parseISO(b.date!)));

  const naechsteEvents = events
    .filter(
      (e) => e.date && isAfter(parseISO(e.date), new Date()) && !e.done
    )
    .sort((a, b) => compareAsc(parseISO(a.date), parseISO(b.date)))
    .slice(0, 6);

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted mt-1">
            {courses.length} Lehrveranstaltungen ·{" "}
            <span className="text-text">
              {totalEcts.toFixed(1)} ECTS{ectsUnclear ? " (teils unklar)" : ""}
            </span>
          </p>
        </div>
        <div className="flex gap-2 text-sm">
          <Link
            href="/calendar"
            className="px-3 py-1.5 rounded-lg border border-border hover:bg-panel2 flex items-center gap-2"
          >
            <CalendarClock size={14} /> Kalender
          </Link>
        </div>
      </header>

      {/* Top row: Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <Stat
            label="Lehrveranstaltungen"
            value={courses.length}
            hint={`${totalEcts.toFixed(1)} ECTS`}
          />
        </Card>
        <Card>
          <Stat
            label="Offene Abgaben"
            value={offeneAbgaben.length}
            hint={
              offeneAbgaben[0]?.deadline
                ? `nächste: ${fmtRelative(offeneAbgaben[0].deadline)}`
                : "—"
            }
          />
        </Card>
        <Card>
          <Stat
            label="Kommende Tests"
            value={kommendeTests.length}
            hint={
              kommendeTests[0]?.date
                ? `nächster: ${fmtRelative(kommendeTests[0].date)}`
                : "—"
            }
          />
        </Card>
        <Card>
          <Stat
            label="Gefährdet"
            value={
              <span className={gefaehrdete.length > 0 ? "text-bad" : ""}>
                {gefaehrdete.length}
              </span>
            }
            hint={gefaehrdete.length === 0 ? "alles im Plan" : "siehe unten"}
          />
        </Card>
      </div>

      {/* Course cards */}
      <Card title="Lehrveranstaltungen">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {rollup.map(({ course, rule, calc }) => (
            <Link
              key={course.id}
              href={`/courses/${encodeURIComponent(course.id)}`}
              className="block bg-panel2 hover:bg-panel2/80 border border-border rounded-xl p-4 transition-colors group"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-muted">
                    {course.lvNumber} · {course.type}
                  </div>
                  <h4 className="font-semibold truncate">{course.name}</h4>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <StatusBadge status={course.status} />
                  <span className="text-[11px] text-muted">
                    {course.ects !== null
                      ? `${course.ects} ECTS${course.ectsUnclear ? "?" : ""}`
                      : "ECTS unklar"}
                  </span>
                </div>
              </div>

              {rule && rule.totalMax !== null ? (
                <>
                  <div className="flex items-baseline justify-between text-sm mb-1.5">
                    <span className="text-muted">Punkte</span>
                    <span className="font-medium">
                      {calc.achieved} / {rule.totalMax}
                    </span>
                  </div>
                  <ProgressBar value={calc.achieved} max={rule.totalMax} />
                  <div className="flex items-center justify-between mt-3 text-xs">
                    <div className="flex items-center gap-2">
                      <GradeBadge grade={calc.currentGrade} />
                      <span className="text-muted">aktuell</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-muted">best:</span>
                      <GradeBadge grade={calc.bestGrade} />
                      <span className="text-muted ml-1">worst:</span>
                      <GradeBadge grade={calc.worstGrade} />
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-xs text-muted py-2">
                  Keine Bewertungsregel
                </div>
              )}

              <div className="flex items-center justify-end mt-3 text-xs text-muted group-hover:text-accent transition-colors">
                Details <ChevronRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </Card>

      {/* Lower row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Gefährdete Lehrveranstaltungen">
          {gefaehrdete.length === 0 ? (
            <p className="text-sm text-muted">
              Keine Lehrveranstaltung aktuell als gefährdet markiert. ✓
            </p>
          ) : (
            <ul className="space-y-2">
              {gefaehrdete.map(({ course, calc }) => (
                <li
                  key={course.id}
                  className="flex items-center justify-between text-sm"
                >
                  <Link
                    href={`/courses/${encodeURIComponent(course.id)}`}
                    className="hover:text-accent flex items-center gap-2"
                  >
                    <AlertTriangle size={14} className="text-warn" />
                    <span className="font-mono text-xs text-muted">
                      {course.lvNumber}
                    </span>
                    <span>{course.name}</span>
                  </Link>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span>worst:</span>
                    <GradeBadge grade={calc.worstGrade} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Offene Abgaben (nächste 7)">
          {offeneAbgaben.length === 0 ? (
            <p className="text-sm text-muted">Alles erledigt. ✓</p>
          ) : (
            <ul className="space-y-2">
              {offeneAbgaben.slice(0, 7).map((a) => {
                const overdue = isOverdue(a.deadline);
                const c = courses.find((c) => c.id === a.courseId);
                return (
                  <li
                    key={a.id}
                    className="flex items-center justify-between text-sm gap-3"
                  >
                    <Link
                      href={`/courses/${encodeURIComponent(a.courseId)}?tab=abgaben`}
                      className="flex items-center gap-2 min-w-0 hover:text-accent"
                    >
                      <span className="font-mono text-[11px] text-muted shrink-0">
                        {c?.lvNumber}
                      </span>
                      <span className="truncate">{a.title}</span>
                    </Link>
                    <span
                      className={
                        overdue
                          ? "text-bad text-xs shrink-0"
                          : "text-muted text-xs shrink-0"
                      }
                    >
                      {fmtRelative(a.deadline)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card title="Kommende Tests / Prüfungen">
          {kommendeTests.length === 0 ? (
            <p className="text-sm text-muted">Keine geplant.</p>
          ) : (
            <ul className="space-y-2">
              {kommendeTests.slice(0, 7).map((t) => {
                const c = courses.find((c) => c.id === t.courseId);
                return (
                  <li
                    key={t.id}
                    className="flex items-center justify-between text-sm gap-3"
                  >
                    <Link
                      href={`/courses/${encodeURIComponent(t.courseId)}?tab=tests`}
                      className="flex items-center gap-2 min-w-0 hover:text-accent"
                    >
                      <GraduationCap size={14} className="text-accent shrink-0" />
                      <span className="font-mono text-[11px] text-muted shrink-0">
                        {c?.lvNumber}
                      </span>
                      <span className="truncate">{t.title}</span>
                    </Link>
                    <span className="text-muted text-xs shrink-0">
                      {fmtDateTime(t.date, t.startTime)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card title="Nächste Termine">
          {naechsteEvents.length === 0 ? (
            <p className="text-sm text-muted">Keine bevorstehenden Termine.</p>
          ) : (
            <ul className="space-y-2">
              {naechsteEvents.map((e) => {
                const c = courses.find((c) => c.id === e.courseId);
                return (
                  <li
                    key={e.id}
                    className="flex items-center justify-between text-sm gap-3"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Clock size={12} className="text-muted shrink-0" />
                      <span className="font-mono text-[11px] text-muted shrink-0">
                        {c?.lvNumber || "—"}
                      </span>
                      <span className="truncate">{e.title}</span>
                    </span>
                    <span className="text-muted text-xs shrink-0">
                      {fmtDate(e.date)}
                      {e.startTime ? ` · ${e.startTime}` : ""}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
