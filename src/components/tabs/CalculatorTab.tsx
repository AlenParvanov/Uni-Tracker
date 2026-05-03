"use client";
import { useUniStore } from "@/lib/store";
import { Card, Stat, ProgressBar } from "@/components/Card";
import { GradeBadge } from "@/components/Badge";
import { calculateGrade, gradeLabel } from "@/lib/grading";
import { fmtNum, fmtPct } from "@/lib/format";
import { AlertTriangle, AlertCircle, CheckCircle2 } from "lucide-react";

export function CalculatorTab({ courseId }: { courseId: string }) {
  const { assignments, tests, gradingRules } = useUniStore();
  const rule = gradingRules.find((r) => r.courseId === courseId);
  const calc = calculateGrade(courseId, assignments, tests, rule);

  if (!rule || calc.cannotCompute) {
    return (
      <Card>
        <div className="flex items-start gap-3">
          <AlertCircle size={18} className="text-warn shrink-0 mt-0.5" />
          <div>
            <div className="font-medium">Berechnung nicht möglich</div>
            <p className="text-sm text-muted mt-1">
              {calc.cannotCompute || "Keine Bewertungsregel hinterlegt."}
            </p>
            <p className="text-xs text-muted mt-2">
              Im Tab „Notenskala" Cutoffs und Gesamtpunkte hinterlegen, dann
              werden hier alle Werte berechnet.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  const needRows = [
    { label: "Note 1", grade: 1 as const, value: calc.needFor1 },
    { label: "Note 2", grade: 2 as const, value: calc.needFor2 },
    { label: "Note 3", grade: 3 as const, value: calc.needFor3 },
    { label: "Note 4", grade: 4 as const, value: calc.needFor4 },
  ];

  const earnableRemaining = Math.max(0, calc.totalMax - calc.maxPossibleSoFar);

  return (
    <div className="space-y-4">
      {/* Top row: current state */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <Stat
            label="Bisher erreicht"
            value={fmtNum(calc.achieved, 1)}
            hint={`von max ${calc.totalMax} möglich`}
          />
        </Card>
        <Card>
          <Stat
            label="Bisher max"
            value={fmtNum(calc.maxPossibleSoFar, 0)}
            hint={`% ihrer max: ${fmtPct(calc.pctCurrent)}`}
          />
        </Card>
        <Card>
          <Stat
            label="Noch offen"
            value={fmtNum(earnableRemaining, 0)}
            hint="Punkte aus offenen Items"
          />
        </Card>
        <Card>
          <Stat
            label="% von Total"
            value={fmtPct(calc.pctOfTotal)}
            hint={`${fmtNum(calc.achieved, 0)} / ${calc.totalMax}`}
          />
        </Card>
      </div>

      {/* Progress + grades */}
      <Card title="Aktueller Stand">
        <ProgressBar value={calc.achieved} max={calc.totalMax} />
        <div className="grid grid-cols-3 gap-4 mt-5">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted">
              Aktuelle Note
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <GradeBadge grade={calc.currentGrade} />
              <span className="text-sm text-muted">
                {gradeLabel(calc.currentGrade)}
              </span>
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted">
              Bestmögliche Note
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <GradeBadge grade={calc.bestGrade} />
              <span className="text-sm text-muted">
                {gradeLabel(calc.bestGrade)}
              </span>
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-muted">
              Schlechtestmögliche Note
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <GradeBadge grade={calc.worstGrade} />
              <span className="text-sm text-muted">
                {gradeLabel(calc.worstGrade)}
              </span>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Was noch nötig (offene Punkte)">
        <ul className="divide-y divide-border/60">
          {needRows.map(({ label, grade, value }) => {
            if (value === null) return null;
            const reachable = value <= earnableRemaining;
            return (
              <li
                key={label}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <div className="flex items-center gap-3">
                  <GradeBadge grade={grade} />
                  <span>{label}</span>
                </div>
                <div className="flex items-center gap-2 text-right">
                  {value === 0 ? (
                    <span className="flex items-center gap-1 text-ok">
                      <CheckCircle2 size={14} /> bereits sicher
                    </span>
                  ) : reachable ? (
                    <span>
                      <span className="text-text font-medium">
                        {fmtNum(value, 1)}
                      </span>
                      <span className="text-muted text-xs">
                        {" "}
                        Pkt nötig (von {fmtNum(earnableRemaining, 0)} möglichen)
                      </span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-bad">
                      <AlertCircle size={14} /> nicht mehr erreichbar
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Card>

      {calc.warning && (
        <Card>
          <div className="flex items-start gap-2 text-sm">
            <AlertTriangle size={16} className="text-warn shrink-0 mt-0.5" />
            <span className="text-text/85">{calc.warning}</span>
          </div>
        </Card>
      )}
    </div>
  );
}
