export function formatTime(seconds: number | null | undefined): string {
  if (seconds == null || !isFinite(seconds) || seconds <= 0) return '--:--.---';
  const total = Math.floor(seconds * 1000);
  const ms = total % 1000;
  const s = Math.floor(total / 1000) % 60;
  const m = Math.floor(total / 60000);
  return `${m}:${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

export function formatDelta(seconds: number): string {
  const sign = seconds >= 0 ? '+' : '-';
  const ms = Math.round(Math.abs(seconds) * 1000);
  return `${sign}${(ms / 1000).toFixed(3)}`;
}

export function shortLap(seconds: number | null | undefined): string {
  if (seconds == null) return '--.---';
  return seconds.toFixed(3);
}
