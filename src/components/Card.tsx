import clsx from "clsx";
import type { ReactNode } from "react";

export function Card({
  children,
  className,
  title,
  action,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  action?: ReactNode;
}) {
  return (
    <section
      className={clsx(
        "bg-panel border border-border rounded-2xl p-5",
        className
      )}
    >
      {(title || action) && (
        <header className="flex items-center justify-between mb-4">
          {title && (
            <h3 className="text-sm font-semibold tracking-wide text-text/90 uppercase">
              {title}
            </h3>
          )}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function ProgressBar({
  value,
  max,
  className,
}: {
  value: number;
  max: number;
  className?: string;
}) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  let barColor = "bg-accent";
  if (pct >= 87.5) barColor = "bg-ok";
  else if (pct >= 50) barColor = "bg-info";
  else if (pct > 0) barColor = "bg-warn";

  return (
    <div
      className={clsx(
        "w-full h-2 bg-panel2 rounded-full overflow-hidden",
        className
      )}
    >
      <div
        className={clsx("h-full transition-all", barColor)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Stat({
  label,
  value,
  hint,
  className,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={clsx("flex flex-col gap-0.5", className)}>
      <span className="text-[11px] uppercase tracking-wider text-muted">
        {label}
      </span>
      <span className="text-base font-medium">{value}</span>
      {hint && <span className="text-[11px] text-muted">{hint}</span>}
    </div>
  );
}
