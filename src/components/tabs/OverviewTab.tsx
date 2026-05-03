"use client";
import { useUniStore } from "@/lib/store";
import { Card, Stat } from "@/components/Card";
import { StatusBadge } from "@/components/Badge";
import { fmtDate, fmtDateTime, fmtRelative } from "@/lib/format";
import { ExternalLink } from "lucide-react";
import { parseISO, isAfter, compareAsc } from "date-fns";

export function OverviewTab({ courseId }: { courseId: string }) {
  const { courses, updateCourse, assignments, tests } = useUniStore();
  const course = courses.find((c) => c.id === courseId)!;

  const courseAssignments = assignments.filter((a) => a.courseId === courseId);
  const courseTests = tests.filter((t) => t.courseId === courseId);

  const nextDeadline = courseAssignments
    .filter(
      (a) => a.deadline && !a.done && isAfter(parseISO(a.deadline), new Date())
    )
    .sort((a, b) => compareAsc(parseISO(a.deadline!), parseISO(b.deadline!)))[0];

  const nextTest = courseTests
    .filter(
      (t) =>
        t.date &&
        t.status !== "bewertet" &&
        isAfter(parseISO(t.date), new Date())
    )
    .sort((a, b) => compareAsc(parseISO(a.date!), parseISO(b.date!)))[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card title="Stammdaten" className="lg:col-span-2">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          <Stat label="LV-Nummer" value={<span className="font-mono">{course.lvNumber}</span>} />
          <Stat label="Typ" value={course.type} />
          <Stat
            label="ECTS"
            value={
              course.ects !== null
                ? `${course.ects}${course.ectsUnclear ? " ?" : ""}`
                : "unklar"
            }
            hint={course.ectsUnclear ? "noch unverifiziert" : undefined}
          />
          <Stat
            label="SWS"
            value={course.sws !== null && course.sws !== undefined ? course.sws : "—"}
          />
          <Stat
            label="Anwesenheitspflicht"
            value={
              course.attendanceRequired === undefined
                ? "—"
                : course.attendanceRequired
                ? "ja"
                : "nein"
            }
          />
          <Stat
            label="Aufzeichnung"
            value={course.recorded || "—"}
          />
          <Stat label="Status" value={<StatusBadge status={course.status} />} />
          <Stat
            label="Zuletzt geprüft"
            value={course.lastChecked ? fmtDate(course.lastChecked) : "—"}
          />
        </div>

        {course.notes && (
          <div className="mt-5 pt-4 border-t border-border">
            <span className="text-[11px] uppercase tracking-wider text-muted">
              Notiz
            </span>
            <p className="text-sm mt-1.5 text-text/85">{course.notes}</p>
          </div>
        )}
      </Card>

      <div className="space-y-4">
        <Card title="Nächste Deadline">
          {nextDeadline ? (
            <div>
              <div className="font-medium">{nextDeadline.title}</div>
              <div className="text-sm text-muted mt-1">
                {fmtDateTime(nextDeadline.deadline)} ·{" "}
                <span className="text-text">
                  {fmtRelative(nextDeadline.deadline)}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted">Keine offenen Abgaben.</p>
          )}
        </Card>

        <Card title="Nächster Test">
          {nextTest ? (
            <div>
              <div className="font-medium">{nextTest.title}</div>
              <div className="text-sm text-muted mt-1">
                {fmtDateTime(nextTest.date, nextTest.startTime)} ·{" "}
                <span className="text-text">{fmtRelative(nextTest.date)}</span>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted">Kein Test geplant.</p>
          )}
        </Card>

        <Card title="Externe Links">
          <div className="flex flex-col gap-2 text-sm">
            {course.tuwelUrl && (
              <a
                href={course.tuwelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent"
              >
                <ExternalLink size={12} /> Kurs-Plattform
              </a>
            )}
            {course.tissUrl && (
              <a
                href={course.tissUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent"
              >
                <ExternalLink size={12} /> Kurs-Info
              </a>
            )}
            {!course.tuwelUrl && !course.tissUrl && (
              <span className="text-muted text-xs">Keine Links hinterlegt.</span>
            )}
          </div>
        </Card>
      </div>

      <Card title="Notiz bearbeiten" className="lg:col-span-3">
        <textarea
          className="w-full min-h-[80px] text-sm"
          value={course.notes || ""}
          onChange={(e) => updateCourse(courseId, { notes: e.target.value })}
          placeholder="Persönliche Notizen…"
        />
      </Card>
    </div>
  );
}
