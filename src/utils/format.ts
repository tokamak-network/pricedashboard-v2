export const DASH = "-";

export function isNum(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v);
}

export function fmt(v: unknown, maxFractionDigits = 0): string {
  return isNum(v)
    ? v.toLocaleString("en-US", { maximumFractionDigits: maxFractionDigits })
    : DASH;
}

// "2026-09-13T22:56:34.944Z" -> "2026-09-13"
export function fmtDate(iso?: string): string {
  return iso && /^\d{4}-\d{2}-\d{2}/.test(iso) ? iso.slice(0, 10) : DASH;
}
