"use client";
import { useState } from "react";
import { notFound, useSearchParams } from "next/navigation";
import { useUniStore } from "@/lib/store";
import { CourseTabs } from "@/components/CourseTabs";
import { OverviewTab } from "@/components/tabs/OverviewTab";
import { AssignmentsTab } from "@/components/tabs/AssignmentsTab";
import { TestsTab } from "@/components/tabs/TestsTab";
import { GradingScaleTab } from "@/components/tabs/GradingScaleTab";
import { CalculatorTab } from "@/components/tabs/CalculatorTab";
import { CalendarTab } from "@/components/tabs/CalendarTab";
import { SourcesTab } from "@/components/tabs/SourcesTab";
import { StatusBadge } from "@/components/Badge";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

const TAB_LIST = [
  "uebersicht",
  "abgaben",
  "tests",
  "notenskala",
  "rechner",
  "kalender",
  "quellen",
] as const;
type TabId = (typeof TAB_LIST)[number];

export default function CoursePage({
  params,
}: {
  params: { id: string };
}) {
  const id = decodeURIComponent(params.id);
  const courses = useUniStore((s) => s.courses);
  const course = courses.find((c) => c.id === id);

  const sp = useSearchParams();
  const initialTab = (sp.get("tab") as TabId) || "uebersicht";
  const [tab, setTab] = useState<TabId>(
    TAB_LIST.includes(initialTab) ? initialTab : "uebersicht"
  );

  if (!course) {
    return (
      <div className="space-y-4">
        <Link href="/" className="text-sm text-muted hover:text-accent flex items-center gap-1">
          <ChevronLeft size={14} /> Dashboard
        </Link>
        <h1 className="text-2xl">Lehrveranstaltung nicht gefunden</h1>
        <p className="text-muted">ID: {id}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="text-xs text-muted hover:text-accent flex items-center gap-1 mb-3"
        >
          <ChevronLeft size={12} /> Dashboard
        </Link>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="font-mono text-xs text-muted mb-1">
              {course.lvNumber} · {course.type}
              {course.ects !== null
                ? ` · ${course.ects} ECTS${course.ectsUnclear ? "?" : ""}`
                : " · ECTS unklar"}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
              {course.name}
            </h1>
          </div>
          <StatusBadge status={course.status} />
        </div>
      </div>

      <CourseTabs current={tab} onChange={setTab} />

      <div>
        {tab === "uebersicht" && <OverviewTab courseId={id} />}
        {tab === "abgaben" && <AssignmentsTab courseId={id} />}
        {tab === "tests" && <TestsTab courseId={id} />}
        {tab === "notenskala" && <GradingScaleTab courseId={id} />}
        {tab === "rechner" && <CalculatorTab courseId={id} />}
        {tab === "kalender" && <CalendarTab courseId={id} />}
        {tab === "quellen" && <SourcesTab courseId={id} />}
      </div>
    </div>
  );
}
