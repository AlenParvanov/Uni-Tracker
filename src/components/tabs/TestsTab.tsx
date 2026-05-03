"use client";
import { useUniStore } from "@/lib/store";
import { Card } from "@/components/Card";
import { Plus, Trash2 } from "lucide-react";
import { fmtRelative } from "@/lib/format";
import type { Test, TestStatus } from "@/lib/types";

export function TestsTab({ courseId }: { courseId: string }) {
  const { tests, updateTest, addTest, removeTest } = useUniStore();
  const list = tests
    .filter((t) => t.courseId === courseId)
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""));

  function newTest() {
    const t: Test = {
      id: `t-${courseId}-${Date.now()}`,
      courseId,
      title: "Neuer Test",
      date: undefined,
      pointsAchieved: null,
      pointsMax: null,
      retakePossible: false,
      registrationRequired: false,
      status: "offen",
    };
    addTest(t);
  }

  return (
    <Card
      title={`Tests / Prüfungen (${list.length})`}
      action={
        <button
          onClick={newTest}
          className="flex items-center gap-1 text-xs text-accent hover:text-accent/80 px-2 py-1 rounded border border-accent/30"
        >
          <Plus size={12} /> Neuer Test
        </button>
      }
    >
      {list.length === 0 ? (
        <p className="text-sm text-muted">Keine Tests hinterlegt.</p>
      ) : (
        <div className="space-y-3">
          {list.map((t) => (
            <div
              key={t.id}
              className="bg-panel2 border border-border rounded-xl p-4"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <input
                  type="text"
                  value={t.title}
                  onChange={(e) =>
                    updateTest(t.id, { title: e.target.value })
                  }
                  className="font-medium bg-transparent border-0 px-0 py-0 focus:bg-panel rounded"
                />
                <button
                  onClick={() => {
                    if (confirm(`Test "${t.title}" löschen?`))
                      removeTest(t.id);
                  }}
                  className="text-muted hover:text-bad"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-muted">Datum</span>
                  <input
                    type="date"
                    value={t.date || ""}
                    onChange={(e) =>
                      updateTest(t.id, { date: e.target.value || undefined })
                    }
                  />
                  {t.date && (
                    <span className="text-[11px] text-muted">
                      {fmtRelative(t.date)}
                    </span>
                  )}
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-muted">Start / Ende</span>
                  <div className="flex gap-1">
                    <input
                      type="time"
                      value={t.startTime || ""}
                      onChange={(e) =>
                        updateTest(t.id, {
                          startTime: e.target.value || undefined,
                        })
                      }
                      className="flex-1 text-xs"
                    />
                    <input
                      type="time"
                      value={t.endTime || ""}
                      onChange={(e) =>
                        updateTest(t.id, {
                          endTime: e.target.value || undefined,
                        })
                      }
                      className="flex-1 text-xs"
                    />
                  </div>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-muted">Punkte</span>
                  <div className="flex gap-1 items-center">
                    <input
                      type="number"
                      value={t.pointsAchieved ?? ""}
                      onChange={(e) =>
                        updateTest(t.id, {
                          pointsAchieved:
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                        })
                      }
                      placeholder="—"
                      className="w-16 text-right text-xs"
                    />
                    <span className="text-muted">/</span>
                    <input
                      type="number"
                      value={t.pointsMax ?? ""}
                      onChange={(e) =>
                        updateTest(t.id, {
                          pointsMax:
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                        })
                      }
                      placeholder="max"
                      className="w-16 text-right text-xs"
                    />
                  </div>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-muted">Gewichtung</span>
                  <input
                    type="number"
                    value={t.weight ?? ""}
                    onChange={(e) =>
                      updateTest(t.id, {
                        weight:
                          e.target.value === ""
                            ? null
                            : Number(e.target.value),
                      })
                    }
                    placeholder="—"
                    className="text-xs"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-muted">Status</span>
                  <select
                    value={t.status}
                    onChange={(e) =>
                      updateTest(t.id, {
                        status: e.target.value as TestStatus,
                      })
                    }
                    className="text-xs"
                  >
                    <option value="offen">offen</option>
                    <option value="absolviert">absolviert</option>
                    <option value="bewertet">bewertet</option>
                    <option value="verpasst">verpasst</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-muted">Anmeldung</span>
                  <div className="flex items-center gap-3 mt-1">
                    <label className="flex items-center gap-1 text-xs">
                      <input
                        type="checkbox"
                        checked={t.registrationRequired}
                        onChange={(e) =>
                          updateTest(t.id, {
                            registrationRequired: e.target.checked,
                          })
                        }
                        className="accent-accent"
                      />
                      nötig
                    </label>
                    <label className="flex items-center gap-1 text-xs">
                      <input
                        type="checkbox"
                        checked={t.registered || false}
                        onChange={(e) =>
                          updateTest(t.id, { registered: e.target.checked })
                        }
                        className="accent-accent"
                      />
                      angemeldet
                    </label>
                  </div>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-muted">Retake möglich</span>
                  <input
                    type="checkbox"
                    checked={t.retakePossible}
                    onChange={(e) =>
                      updateTest(t.id, { retakePossible: e.target.checked })
                    }
                    className="self-start accent-accent mt-1"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-muted">Retake-Datum</span>
                  <input
                    type="date"
                    value={t.retakeDate || ""}
                    onChange={(e) =>
                      updateTest(t.id, {
                        retakeDate: e.target.value || undefined,
                      })
                    }
                    className="text-xs"
                  />
                </label>
              </div>

              {t.notes && (
                <div className="mt-3 text-xs text-muted">
                  <span className="text-warn">Hinweis:</span> {t.notes}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
