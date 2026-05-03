"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Course,
  Assignment,
  Test,
  GradingRule,
  UniEvent,
} from "./types";

import seedCourses from "../../data/courses.json";
import seedAssignments from "../../data/assignments.json";
import seedTests from "../../data/tests.json";
import seedGradingRules from "../../data/gradingRules.json";
import seedEvents from "../../data/events.json";

interface UniState {
  courses: Course[];
  assignments: Assignment[];
  tests: Test[];
  gradingRules: GradingRule[];
  events: UniEvent[];

  updateCourse: (id: string, patch: Partial<Course>) => void;
  updateAssignment: (id: string, patch: Partial<Assignment>) => void;
  addAssignment: (a: Assignment) => void;
  removeAssignment: (id: string) => void;
  updateTest: (id: string, patch: Partial<Test>) => void;
  addTest: (t: Test) => void;
  removeTest: (id: string) => void;
  updateGradingRule: (id: string, patch: Partial<GradingRule>) => void;
  updateEvent: (id: string, patch: Partial<UniEvent>) => void;
  addEvent: (e: UniEvent) => void;
  removeEvent: (id: string) => void;
  resetToSeed: () => void;
}

const SEED = {
  courses: seedCourses as Course[],
  assignments: seedAssignments as Assignment[],
  tests: seedTests as Test[],
  gradingRules: seedGradingRules as GradingRule[],
  events: seedEvents as UniEvent[],
};

export const useUniStore = create<UniState>()(
  persist(
    (set) => ({
      ...SEED,

      updateCourse: (id, patch) =>
        set((s) => ({
          courses: s.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),
      updateAssignment: (id, patch) =>
        set((s) => ({
          assignments: s.assignments.map((a) =>
            a.id === id ? { ...a, ...patch } : a
          ),
        })),
      addAssignment: (a) =>
        set((s) => ({ assignments: [...s.assignments, a] })),
      removeAssignment: (id) =>
        set((s) => ({ assignments: s.assignments.filter((a) => a.id !== id) })),

      updateTest: (id, patch) =>
        set((s) => ({
          tests: s.tests.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),
      addTest: (t) => set((s) => ({ tests: [...s.tests, t] })),
      removeTest: (id) =>
        set((s) => ({ tests: s.tests.filter((t) => t.id !== id) })),

      updateGradingRule: (id, patch) =>
        set((s) => ({
          gradingRules: s.gradingRules.map((g) =>
            g.id === id ? { ...g, ...patch } : g
          ),
        })),
      updateEvent: (id, patch) =>
        set((s) => ({
          events: s.events.map((e) => (e.id === id ? { ...e, ...patch } : e)),
        })),
      addEvent: (e) => set((s) => ({ events: [...s.events, e] })),
      removeEvent: (id) =>
        set((s) => ({ events: s.events.filter((e) => e.id !== id) })),

      resetToSeed: () => set(() => ({ ...SEED })),
    }),
    { name: "uni-tracker-store", version: 1 }
  )
);
