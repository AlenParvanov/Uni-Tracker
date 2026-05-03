"use client";
import { useUniStore } from "@/lib/store";
import { Card } from "@/components/Card";
import { StatusBadge } from "@/components/Badge";
import { fmtDateTime, fmtRelative, isOverdue } from "@/lib/format";
import { Plus, Trash2, AlertCircle } from "lucide-react";
import type { Assignment, AssignmentStatus } from "@/lib/types";

export function AssignmentsTab({ courseId }: { courseId: string }) {
  const {
    assignments,
    updateAssignment,
    addAssignment,
    removeAssignment,
  } = useUniStore();

  const list = assignments
    .filter((a) => a.courseId === courseId)
    .sort((a, b) => (a.deadline || "").localeCompare(b.deadline || ""));

  function newAssignment() {
    const a: Assignment = {
      id: `a-${courseId}-${Date.now()}`,
      courseId,
      title: "Neue Abgabe",
      deadline: undefined,
      pointsAchieved: null,
      pointsMax: null,
      status: "offen",
      done: false,
      submitted: false,
    };
    addAssignment(a);
  }

  return (
    <Card
      title={`Abgaben (${list.length})`}
      action={
        <button
          onClick={newAssignment}
          className="flex items-center gap-1 text-xs text-accent hover:text-accent/80 px-2 py-1 rounded border border-accent/30"
        >
          <Plus size={12} /> Neue Abgabe
        </button>
      }
    >
      {list.length === 0 ? (
        <p className="text-sm text-muted">Keine Abgaben hinterlegt.</p>
      ) : (
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-muted border-b border-border">
                <th className="px-2 py-2 w-8">✓</th>
                <th className="px-2 py-2">Titel</th>
                <th className="px-2 py-2">Deadline</th>
                <th className="px-2 py-2 text-right">Punkte</th>
                <th className="px-2 py-2">Status</th>
                <th className="px-2 py-2 w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {list.map((a) => {
                const overdue = !a.done && !a.submitted && isOverdue(a.deadline);
                return (
                  <tr key={a.id} className="hover:bg-panel2/40">
                    <td className="px-2 py-2">
                      <input
                        type="checkbox"
                        checked={a.done}
                        onChange={(e) =>
                          updateAssignment(a.id, { done: e.target.checked })
                        }
                        className="size-4 accent-accent"
                      />
                    </td>
                    <td className="px-2 py-2">
                      <input
                        type="text"
                        value={a.title}
                        onChange={(e) =>
                          updateAssignment(a.id, { title: e.target.value })
                        }
                        className="w-full bg-transparent border-0 px-0 py-0 hover:bg-panel2 focus:bg-panel2 rounded"
                      />
                      <label className="flex items-center gap-2 text-[11px] text-muted mt-1">
                        <input
                          type="checkbox"
                          checked={a.submitted}
                          onChange={(e) =>
                            updateAssignment(a.id, {
                              submitted: e.target.checked,
                              status: e.target.checked
                                ? ("abgegeben" as AssignmentStatus)
                                : a.status,
                            })
                          }
                          className="accent-accent"
                        />
                        abgegeben
                      </label>
                    </td>
                    <td className="px-2 py-2 whitespace-nowrap">
                      <input
                        type="datetime-local"
                        value={a.deadline ? a.deadline.slice(0, 16) : ""}
                        onChange={(e) =>
                          updateAssignment(a.id, {
                            deadline: e.target.value || undefined,
                          })
                        }
                        className="text-xs"
                      />
                      {a.deadline && (
                        <div
                          className={`text-[11px] mt-1 ${
                            overdue ? "text-bad" : "text-muted"
                          }`}
                        >
                          {overdue ? (
                            <span className="flex items-center gap-1">
                              <AlertCircle size={10} /> verspätet
                            </span>
                          ) : (
                            fmtRelative(a.deadline)
                          )}
                        </div>
                      )}
                    </td>
                    <td className="px-2 py-2 text-right whitespace-nowrap">
                      <input
                        type="number"
                        value={a.pointsAchieved ?? ""}
                        onChange={(e) =>
                          updateAssignment(a.id, {
                            pointsAchieved:
                              e.target.value === ""
                                ? null
                                : Number(e.target.value),
                          })
                        }
                        placeholder="—"
                        className="w-16 text-right"
                      />
                      <span className="text-muted mx-1">/</span>
                      <input
                        type="number"
                        value={a.pointsMax ?? ""}
                        onChange={(e) =>
                          updateAssignment(a.id, {
                            pointsMax:
                              e.target.value === ""
                                ? null
                                : Number(e.target.value),
                          })
                        }
                        placeholder="max"
                        className="w-16 text-right"
                      />
                    </td>
                    <td className="px-2 py-2">
                      <select
                        value={a.status}
                        onChange={(e) =>
                          updateAssignment(a.id, {
                            status: e.target.value as AssignmentStatus,
                          })
                        }
                        className="text-xs"
                      >
                        <option value="offen">offen</option>
                        <option value="in_arbeit">in Arbeit</option>
                        <option value="abgegeben">abgegeben</option>
                        <option value="bewertet">bewertet</option>
                        <option value="verspaetet">verspätet</option>
                      </select>
                    </td>
                    <td className="px-2 py-2">
                      <button
                        onClick={() => {
                          if (confirm(`Abgabe "${a.title}" löschen?`))
                            removeAssignment(a.id);
                        }}
                        className="text-muted hover:text-bad"
                        title="Löschen"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
