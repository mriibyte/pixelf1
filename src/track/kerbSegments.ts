export interface AuthoredKerbSegment {
  start: number;
  end: number;
  side: -1 | 0 | 1;
}

export interface SampledKerbSpan {
  a: number;
  b: number;
  side: -1 | 0 | 1;
}

/**
 * Convert normalized lap-progress kerb spans into path sample ranges.
 * null means legacy data (use auto-detection); [] means the player cleared all kerbs.
 */
export function resolveKerbSegments(
  sampleCount: number,
  segments: readonly AuthoredKerbSegment[] | undefined,
): SampledKerbSpan[] | null {
  if (segments === undefined) return null;
  if (!Number.isInteger(sampleCount) || sampleCount < 8) return [];

  const result: SampledKerbSpan[] = [];
  for (const segment of segments) {
    if (!Number.isFinite(segment.start) || !Number.isFinite(segment.end)) continue;
    const start = ((segment.start % 1) + 1) % 1;
    const span = ((segment.end - segment.start) % 1 + 1) % 1;
    if (span < 0.004) continue;
    const side: -1 | 0 | 1 = segment.side === -1 || segment.side === 1 ? segment.side : 0;
    const a = Math.floor(start * sampleCount + 1e-9);
    const b = a + Math.max(3, Math.floor(span * sampleCount + 1e-9));
    result.push({ a, b, side });
  }
  return result;
}
