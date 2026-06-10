export function clampNumber(value, min, max) {
  const n = Number(value);
  if (Number.isNaN(n)) return min;
  return Math.min(max, Math.max(min, n));
}

export function confidenceToPercent(confidence) {
  const c = Number(confidence);
  if (Number.isNaN(c)) return 0;
  // Backend/AI may return 0..1 or 0..100; normalize to 0..100.
  const normalized = c <= 1 ? c * 100 : c;
  return clampNumber(normalized, 0, 100);
}

export function formatDateTime(value) {
  if (!value) return "—";
  // Spring LocalDateTime usually serializes like "2026-01-30T12:34:56.123"
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

