²×hº×.¶Ø^•«-ãM4¡ý´ÛŽÊ×¬ames;
  return saveGhosts(ghosts);
}

export function loadGhost(trackId: string): GhostFrame[] | null {
  const ghosts = loadGhosts();
  const g = ghosts[trackId];
  return Array.isArray(g) && g.length ? g : null;
}

/**
 * Old builds stored best laps and ghosts under the circuit display name (and
 * sometimes its slug). Move those entries onto the stable circuit id when
 * that id is unambiguous. Records under an id are left alone.
 */
export function migrateLegacyRecords(tracks: SavedTrack[]): {
  bestsMigrated: number;
  ghostsMigrated: number;
} {
  // Built-in names and slugs always win. A custom track can never replace a
  // built-in alias, even when it uses the same display name.
  const builtinAliases = new Map<string, string>();
  for (const p of PRESETS) {
    builtinAliases.set(p.name.toLowerCase(), p.id);
    builtinAliases.set(slug(p.name), p.id);
  }
  // Collect every alias each custom track claims (name and slug). An alias
  // claimed by more than one custom track is ambiguous and is not migrated.
  const customAliases = new Map<string, Set<string>>();
  for (const t of tracks) {
    for (const key of new Set([t.name.toLowerCase(), slug(t.name)])) {
      if (builtinAliases.has(key)) continue;
      const owners = customAliases.get(key) ?? new Set<string>();
      owners.add(t.id);
      customAliases.set(key, owners);
    }
  }
  const byAlias = new Map<string, string>(builtinAliases);
  for (const [key, owners] of customAliases) {
    if (owners.size === 1) byAlias.set(key, owners.values().next().value as string);
  }
  const resolve = (key: string): string | null => {
    if (PRESETS.some((p) => p.id === key) || tracks.some((t) => t.id === key)) return null;
    return byAlias.get(key.toLowerCase()) ?? byAlias.get(slug(key)) ?? null;
  };

  let bestsMigrated = 0;
  const bests = loadBests();
  let bestsChanged = false;
  for (const [key, value] of Object.entries(bests)) {
    const target = resolve(key);
    if (!target) continue;
    if (!(target in bests) || value < bests[target]) bests[target] = value;
    delete bests[key];
    bestsChanged = true;
    bestsMigrated++;
  }
  if (bestsChanged) saveBests(bests);

  let ghostsMigrated = 0;
  const ghosts = loadGhosts();
  let ghostsChanged = false;
  for (const [key, frames] of Object.entries(ghosts)) {
    const target = resolve(key);
    if (!target) continue;
    if (!(target in ghosts)) ghosts[target] = frames;
    delete ghosts[key];
    ghostsChanged = true;
    ghostsMigrated++;
  }
  if (ghostsChanged) saveGhosts(ghosts);
  return { bestsMigrated, ghostsMigrated };
}

function slug(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, '-');
}

export const STORAGE_KEYS = KEYS;

/** Central validated write used by other persisted systems (e.g. championship). */
export function writeRaw(key: string, value: unknown): boolean {
  return write(key, value);
}

export function readRawJson<T>(key: string, fallback: T): T {
  return readRaw(key, fallback);
}
