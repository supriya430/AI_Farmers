export function formatDate(d: string | Date) {
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toISOString().slice(0, 10);
}
export function calcGDD(tMin: number, tMax: number, base = 10) {
  return Math.max(0, (tMin + tMax) / 2 - base);
}
