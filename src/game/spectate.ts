export interface SpectateCandidate {
  id: number;
  position: number;
  finished: boolean;
  retired: boolean;
}

function orderedSelectableDrivers<T extends SpectateCandidate>(drivers: readonly T[]): T[] {
  return drivers
    .filter((driver) => !driver.retired)
    .slice()
    .sort((a, b) => a.position - b.position);
}

/** Best-placed driver who is still racing, used when spectating starts. */
export function pickRunningSpectateDriver<T extends SpectateCandidate>(
  drivers: readonly T[],
): T | null {
  return drivers
    .filter((driver) => !driver.finished && !driver.retired)
    .slice()
    .sort((a, b) => a.position - b.position)[0] ?? null;
}

/**
 * Cycles through all non-retired drivers. Finished drivers remain selectable
 * for their cooldown lap, but a retired car is skipped.
 */
export function cycleSpectateDriver<T extends SpectateCandidate>(
  drivers: readonly T[],
  currentId: number | null,
  direction: number,
): T | null {
  const ordered = orderedSelectableDrivers(drivers);
  if (!ordered.length) return null;
  const currentIndex = ordered.findIndex((driver) => driver.id === currentId);
  if (currentIndex < 0) return direction < 0 ? ordered[ordered.length - 1] : ordered[0];
  const step = direction < 0 ? -1 : 1;
  return ordered[(currentIndex + step + ordered.length) % ordered.length];
}
