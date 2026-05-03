"use client";
import { useUniStore } from "@/lib/store";
import { Card } from "@/components/Card";
import { ExternalLink } from "lucide-react";
import { fmtDate } from "@/lib/format";

export function SourcesTab({ courseId }: { courseId: string }) {
  const { courses, updateCourse, gradingRules } = useUniStore();
  const course = courses.find((c) => c.id === courseId)!;
  const rule = gradingRules.find((r) => r.courseId === courseId);

  const linkSet = [
    { label: "Kurs-Plattform", url: course.tuwelUrl },
    { label: "Kurs-Info", url: course.tissUrl },
  ].filter((l) => l.url);

  return (
    <div className="space-y-4">
      <Card title="Direkter Zugang">
        {linkSet.length === 0 ? (
          <p className="text-sm text-muted">
            Keine Links hinterlegt. URLs lassen sich in <code>data/courses.json</code> als{" "}
            <code>tuwelUrl</code> und <code>tissUrl</code> setzen.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            {linkSet.map((l) => (
              <a
                key={l.label}
                href={l.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-panel2 hover:bg-panel2/80 border border-border rounded-lg px-3 py-2 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <ExternalLink size={14} /> {l.label}
                </span>
                <span className="text-[11px] text-muted">öffnen</span>
              </a>
            ))}
          </div>
        )}
      </Card>

      <Card title="Quellenangaben">
        <div className="space-y-3 text-sm">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-muted uppercase tracking-wider">
              Quelle (Stammdaten)
            </span>
            <input
              type="text"
              value={course.source || ""}
              onChange={(e) => updateCourse(courseId, { source: e.target.value })}
              placeholder="z.B. Vorbesprechung + Kursleitfaden"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-muted uppercase tracking-wider">
              Zuletzt geprüft
            </span>
            <input
              type="date"
              value={course.lastChecked || ""}
              onChange={(e) =>
                updateCourse(courseId, { lastChecked: e.target.value })
              }
            />
            {course.lastChecked && (
              <span className="text-[11px] text-muted">
                {fmtDate(course.lastChecked)}
              </span>
            )}
          </label>
          {rule?.source && (
            <div className="text-xs text-muted pt-2 border-t border-border">
              Quelle Bewertungsregel:{" "}
              <span className="text-text">{rule.source}</span>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
