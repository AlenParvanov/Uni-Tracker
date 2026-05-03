"use client";
import { useUniStore } from "@/lib/store";
import { Card } from "@/components/Card";
import { GradeBadge } from "@/components/Badge";
import { AlertTriangle } from "lucide-react";
import { fmtNum } from "@/lib/format";

export function GradingScaleTab({ courseId }: { courseId: string }) {
  const { gradingRules, updateGradingRule } = useUniStore();
  const rule = gradingRules.find((r) => r.courseId === courseId);

  if (!rule) {
    return (
      <Card>
        <p className="text-sm text-muted">
          Keine Bewertungsregel hinterlegt.
        </p>
      </Card>
    );
  }

  const set = (patch: Partial<typeof rule>) => updateGradingRule(rule.id, patch);

  return (
    <div className="space-y-4">
      {rule.unclear && (
        <div className="bg-warn/10 border border-warn/30 rounded-xl p-4 text-sm flex items-start gap-2">
          <AlertTriangle size={16} className="text-warn shrink-0 mt-0.5" />
          <div>
            <div className="font-medium text-warn">Cutoffs noch unverifiziert</div>
            <div className="text-text/80 mt-1">
              Die Werte sind ein Platzhalter. Aus den offiziellen Kurs-Unterlagen
              verifizieren und ggf. anpassen.
            </div>
          </div>
        </div>
      )}

      <Card title="Notenskala">
        <div className="space-y-2">
          {(
            [
              ["grade1Min", 1, "1 (sehr gut)"],
              ["grade2Min", 2, "2 (gut)"],
              ["grade3Min", 3, "3 (befriedigend)"],
              ["grade4Min", 4, "4 (genügend)"],
            ] as const
          ).map(([key, num, label]) => {
            const v = rule[key];
            return (
              <div
                key={key}
                className="flex items-center justify-between gap-3 bg-panel2 border border-border rounded-lg px-3 py-2"
              >
                <div className="flex items-center gap-3">
                  <GradeBadge grade={num as 1 | 2 | 3 | 4} />
                  <span className="text-sm">{label}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted">≥</span>
                  <input
                    type="number"
                    value={v ?? ""}
                    onChange={(e) =>
                      set({
                        [key]:
                          e.target.value === ""
                            ? null
                            : Number(e.target.value),
                      } as Partial<typeof rule>)
                    }
                    className="w-24 text-right"
                  />
                  <span className="text-muted text-xs">
                    /{" "}
                    {rule.totalMax !== null
                      ? rule.totalMax
                      : "—"}
                  </span>
                  {v !== null && rule.totalMax !== null && (
                    <span className="text-[11px] text-muted w-12 text-right">
                      {((v / rule.totalMax) * 100).toFixed(1)} %
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          <div className="flex items-center justify-between gap-3 px-3 py-2 mt-2">
            <div className="text-sm font-medium">Gesamtpunkte (max)</div>
            <input
              type="number"
              value={rule.totalMax ?? ""}
              onChange={(e) =>
                set({
                  totalMax:
                    e.target.value === "" ? null : Number(e.target.value),
                })
              }
              className="w-24 text-right"
            />
          </div>
        </div>
      </Card>

      <Card title="Knock-Out & Bestehensbedingungen">
        {rule.knockoutCriteria && rule.knockoutCriteria.length > 0 ? (
          <ul className="space-y-2 text-sm">
            {rule.knockoutCriteria.map((k, i) => (
              <li key={i} className="flex items-start gap-2">
                <AlertTriangle size={14} className="text-warn shrink-0 mt-0.5" />
                <span>{k}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">
            Keine Knock-Out-Kriterien hinterlegt.
          </p>
        )}
        {rule.positiveMin !== null && (
          <div className="mt-3 text-sm text-muted">
            Mindestpunkte für positive Note: <span className="text-text">{fmtNum(rule.positiveMin, 0)}</span>
          </div>
        )}
      </Card>

      <Card title="Beschreibung & Quelle">
        <textarea
          className="w-full text-sm min-h-[80px]"
          value={rule.description || ""}
          onChange={(e) => set({ description: e.target.value })}
          placeholder="Beschreibung des Bewertungsschemas…"
        />
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-muted uppercase tracking-wider">
              Quelle
            </span>
            <input
              type="text"
              value={rule.source || ""}
              onChange={(e) => set({ source: e.target.value })}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[11px] text-muted uppercase tracking-wider">
              Retake-Regeln
            </span>
            <input
              type="text"
              value={rule.retakeRules || ""}
              onChange={(e) => set({ retakeRules: e.target.value })}
            />
          </label>
        </div>
      </Card>
    </div>
  );
}
