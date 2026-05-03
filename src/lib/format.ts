import { format, parseISO, differenceInCalendarDays, isAfter } from "date-fns";
import { de } from "date-fns/locale";

export function fmtDate(d?: string | null) {
  if (!d) return "—";
  try {
    return format(parseISO(d), "EEE dd.MM.yyyy", { locale: de });
  } catch {
    return d;
  }
}

export function fmtDateTime(d?: string | null, time?: string | null) {
  if (!d) return "—";
  const date = fmtDate(d);
  return time ? `${date}, ${time}` : date;
}

export function fmtRelative(d?: string | null): string {
  if (!d) return "—";
  try {
    const target = parseISO(d);
    const days = differenceInCalendarDays(target, new Date());
    if (days === 0) return "heute";
    if (days === 1) return "morgen";
    if (days === -1) return "gestern";
    if (days > 0) return `in ${days} T`;
    return `vor ${-days} T`;
  } catch {
    return d;
  }
}

export function isOverdue(deadline?: string | null): boolean {
  if (!deadline) return false;
  try {
    return isAfter(new Date(), parseISO(deadline));
  } catch {
    return false;
  }
}

export function fmtNum(n: number | null | undefined, digits = 1): string {
  if (n === null || n === undefined) return "—";
  return n.toFixed(digits).replace(".", ",");
}

export function fmtPct(n: number | null | undefined, digits = 1): string {
  if (n === null || n === undefined) return "—";
  return `${n.toFixed(digits).replace(".", ",")} %`;
}
