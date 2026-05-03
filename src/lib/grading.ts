import type {
  Assignment,
  Test,
  GradingRule,
  CalculatedGrade,
} from "./types";

type Grade = 1 | 2 | 3 | 4 | 5;

export function gradeForPoints(
  pts: number,
  rule: GradingRule
): Grade | null {
  if (
    rule.grade1Min === null ||
    rule.grade2Min === null ||
    rule.grade3Min === null ||
    rule.grade4Min === null
  ) {
    return null;
  }
  if (pts >= rule.grade1Min) return 1;
  if (pts >= rule.grade2Min) return 2;
  if (pts >= rule.grade3Min) return 3;
  if (pts >= rule.grade4Min) return 4;
  return 5;
}

export function calculateGrade(
  courseId: string,
  assignments: Assignment[],
  tests: Test[],
  rule?: GradingRule
): CalculatedGrade {
  const empty: CalculatedGrade = {
    achieved: 0,
    maxPossibleSoFar: 0,
    totalMax: 0,
    remaining: 0,
    pctCurrent: 0,
    pctOfTotal: 0,
    currentGrade: null,
    bestGrade: null,
    worstGrade: null,
    needFor1: null,
    needFor2: null,
    needFor3: null,
    needFor4: null,
  };

  if (!rule || rule.totalMax === null) {
    return {
      ...empty,
      cannotCompute: "Keine Bewertungsregel oder totalMax unbekannt.",
    };
  }

  const totalMax = rule.totalMax;

  const items = [
    ...assignments
      .filter((a) => a.courseId === courseId)
      .map((a) => ({
        achieved: a.pointsAchieved,
        max: a.pointsMax,
      })),
    ...tests
      .filter((t) => t.courseId === courseId)
      .map((t) => ({
        achieved: t.pointsAchieved,
        max: t.pointsMax,
      })),
  ].filter((x) => x.max !== null && x.max > 0);

  let achieved = 0;
  let maxPossibleSoFar = 0;
  for (const it of items) {
    if (it.achieved !== null) {
      achieved += it.achieved;
      maxPossibleSoFar += it.max!;
    }
  }
  const openMax = items
    .filter((it) => it.achieved === null)
    .reduce((s, it) => s + (it.max || 0), 0);

  const remaining = Math.max(0, totalMax - achieved);
  const bestPossible = Math.min(totalMax, achieved + openMax);
  const worstPossible = achieved;

  const pctCurrent =
    maxPossibleSoFar > 0 ? (achieved / maxPossibleSoFar) * 100 : 0;
  const pctOfTotal = (achieved / totalMax) * 100;

  const currentGrade = gradeForPoints(achieved, rule);
  const bestGrade = gradeForPoints(bestPossible, rule);
  const worstGrade = gradeForPoints(worstPossible, rule);

  function needFor(g1: number | null): number | null {
    if (g1 === null) return null;
    return Math.max(0, g1 - achieved);
  }

  let warning: string | undefined;
  if (rule.knockoutCriteria && rule.knockoutCriteria.length > 0) {
    warning = `Knock-Out-Kriterien beachten: ${rule.knockoutCriteria.join(", ")}`;
  }

  return {
    achieved,
    maxPossibleSoFar,
    totalMax,
    remaining,
    pctCurrent,
    pctOfTotal,
    currentGrade,
    bestGrade,
    worstGrade,
    needFor1: needFor(rule.grade1Min),
    needFor2: needFor(rule.grade2Min),
    needFor3: needFor(rule.grade3Min),
    needFor4: needFor(rule.grade4Min),
    warning,
  };
}

export function gradeLabel(g: Grade | null): string {
  if (g === null) return "—";
  const labels: Record<Grade, string> = {
    1: "1 (sehr gut)",
    2: "2 (gut)",
    3: "3 (befriedigend)",
    4: "4 (genügend)",
    5: "5 (nicht genügend)",
  };
  return labels[g];
}
