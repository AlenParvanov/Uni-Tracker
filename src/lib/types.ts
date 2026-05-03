// Domain types

export type CourseStatus =
  | "ok"
  | "kritisch"
  | "gefaehrdet"
  | "abgeschlossen"
  | "offen"
  | "unklar";

export type AssignmentStatus = "offen" | "in_arbeit" | "abgegeben" | "bewertet" | "verspaetet";

export type TestStatus = "offen" | "absolviert" | "bewertet" | "verpasst";

export type EventCategory =
  | "vorlesung"
  | "uebung"
  | "test"
  | "pruefung"
  | "retake"
  | "deadline"
  | "anmeldefrist"
  | "sonstiges";

export interface Course {
  id: string;
  lvNumber: string;
  name: string;
  type: string;
  ects: number | null;
  ectsUnclear?: boolean;
  sws?: number | null;
  status: CourseStatus;
  tuwelUrl?: string;
  tissUrl?: string;
  attendanceRequired?: boolean;
  recorded?: "ja" | "nein" | "unklar";
  notes?: string;
  source?: string;
  lastChecked?: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  deadline?: string;
  pointsAchieved: number | null;
  pointsMax: number | null;
  weight?: number | null;
  status: AssignmentStatus;
  done: boolean;
  submitted: boolean;
  notes?: string;
  source?: string;
}

export interface Test {
  id: string;
  courseId: string;
  title: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  pointsAchieved: number | null;
  pointsMax: number | null;
  weight?: number | null;
  retakePossible: boolean;
  retakeDate?: string;
  registrationRequired: boolean;
  registered?: boolean;
  status: TestStatus;
  notes?: string;
  source?: string;
}

export interface GradingRule {
  id: string;
  courseId: string;
  totalMax: number | null;
  grade1Min: number | null;
  grade2Min: number | null;
  grade3Min: number | null;
  grade4Min: number | null;
  positiveMin: number | null;
  description?: string;
  knockoutCriteria?: string[];
  retakeRules?: string;
  source?: string;
  unclear?: boolean;
}

export interface UniEvent {
  id: string;
  courseId?: string;
  title: string;
  date: string;
  startTime?: string;
  endTime?: string;
  category: EventCategory;
  location?: string;
  source?: string;
  done?: boolean;
  notes?: string;
}

export interface CalculatedGrade {
  achieved: number;
  maxPossibleSoFar: number;
  totalMax: number;
  remaining: number;
  pctCurrent: number;
  pctOfTotal: number;
  currentGrade: 1 | 2 | 3 | 4 | 5 | null;
  bestGrade: 1 | 2 | 3 | 4 | 5 | null;
  worstGrade: 1 | 2 | 3 | 4 | 5 | null;
  needFor1: number | null;
  needFor2: number | null;
  needFor3: number | null;
  needFor4: number | null;
  warning?: string;
  cannotCompute?: string;
}
