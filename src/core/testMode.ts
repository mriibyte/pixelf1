const env = (import.meta as unknown as { env?: { DEV?: boolean } }).env;

/** Debug hooks are exposed only in dev builds or with an explicit ?test flag. */
export function isTestMode(
  dev: boolean = Boolean(env?.DEV),
  search?: string,
): boolean {
  if (dev) return true;
  const query =
    search ?? (typeof location !== 'undefined' ? location.search : '');
  try {
    return new URLSearchParams(query).has('test');
  } catch {
    return false;
  }
}
