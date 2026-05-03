import clsx from "clsx";
import type { CourseStatus, AssignmentStatus, TestStatus } from "@/lib/types";

const statusColors: Record<string, string> = {
  ok: "bg-ok/15 text-ok border-ok/30",
  kritisch: "bg-warn/15 text-warn border-warn/30",
  gefaehrdet: "bg-bad/15 text-bad border-bad/30",
  abgeschlossen: "bg-info/15 text-info border-info/30",
  offen: "bg-muted/15 text-muted border-muted/30",
  unklar: "bg-muted/10 text-muted border-muted/30",
  in_arbeit: "bg-info/15 text-info border-info/30",
  abgegeben: "bg-info/15 text-info border-info/30",
  bewertet: "bg-ok/15 text-ok border-ok/30",
  verspaetet: "bg-bad/15 text-bad border-bad/30",
  absolviert: "bg-info/15 text-info border-info/30",
  verpasst: "bg-bad/15 text-bad border-bad/30",
};

const statusLabels: Record<string, string> = {
  ok: "OK",
  kritisch: "kritisch",
  gefaehrdet: "gefährdet",
  abgeschlossen: "abgeschlossen",
  offen: "offen",
  unklar: "unklar",
  in_arbeit: "in Arbeit",
  abgegeben: "abgegeben",
  bewertet: "bewertet",
  verspaetet: "verspätet",
  absolviert: "absolviert",
  verpasst: "verpasst",
};

export function StatusBadge({
  status,
  className,
}: {
  status: CourseStatus | AssignmentStatus | TestStatus | string;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap",
        statusColors[status] || "bg-panel2 text-muted border-border",
        className
      )}
    >
      {statusLabels[status] || status}
    </span>
  );
}

export function GradeBadge({ grade }: { grade: 1 | 2 | 3 | 4 | 5 | null }) {
  if (grade === null) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-panel2 text-muted border border-border">
        ?
      </span>
    );
  }
  const colors = {
    1: "bg-ok/20 text-ok border-ok/40",
    2: "bg-info/20 text-info border-info/40",
    3: "bg-accent/20 text-accent border-accent/40",
    4: "bg-warn/20 text-warn border-warn/40",
    5: "bg-bad/20 text-bad border-bad/40",
  };
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border",
        colors[grade]
      )}
    >
      {grade}
    </span>
  );
}
