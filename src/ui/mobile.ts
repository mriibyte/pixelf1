/**
 * Mobile shell helpers: fullscreen + landscape lock on the first tap, the
 * fullscreen-refused hint, and the portrait rotate overlay.
 */

type FullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};
type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

let hintShown = false;
let hintTimer: number | undefined;
let overlay: HTMLElement | null = null;
let hint: HTMLElement | null = null;

export function isTouchUi(): boolean {
  return document.documentElement.classList.contains('touch-ui');
}

export function isPortraitViewport(): boolean {
  return window.innerHeight > window.innerWidth;
}

function ensureMobileNodes(): void {
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'rotate-overlay';
    overlay.className = 'rotate-overlay hidden';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Rotate your phone');
    overlay.innerHTML = `
      <div class="rotate-card">
        <div class="rotate-icon" aria-hidden="true">▭</div>
        <div class="rotate-title">ROTATE YOUR PHONE</div>
        <div class="rotate-sub">LANDSCAPE MODE</div>
      </div>
    `;
    document.body.appendChild(overlay);
  }
  if (!hint) {
    hint = document.createElement('div');
    hint.id = 'mobile-hint';
    hint.className = 'mobile-hint hidden';
    hint.setAttribute('role', 'status');
    hint.textContent = 'Open in Chrome or add to Home Screen';
    document.body.appendChild(hint);
  }
}

/** Show the "Open in Chrome or add to Home Screen" hint once per page load. */
export function showFullscreenRefusedHint(): void {
  if (hintShown) return;
  hintShown = true;
  ensureMobileNodes();
  if (!hint) return;
  hint.classList.remove('hidden');
  if (hintTimer) window.clearTimeout(hintTimer);
  hintTimer = window.setTimeout(() => {
    hint?.classList.add('hidden');
    hintTimer = undefined;
  }, 7000);
}

async function requestFullscreenSafe(): Promise<boolean> {
  const doc = document as FullscreenDocument;
  const el = document.documentElement as FullscreenElement;
  if (doc.fullscreenElement || doc.webkitFullscreenElement) return true;
  try {
    if (typeof el.requestFullscreen === 'function') {
      await el.requestFullscreen({ navigationUI: 'hide' });
      return true;
    }
    if (typeof el.webkitRequestFullscreen === 'function') {
      await el.webkitRequestFullscreen();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function lockLandscape(): Promise<void> {
  try {
    const orientation = screen.orientation as
      | (ScreenOrientation & { lock?: (o: string) => Promise<void> })
      | undefined;
    if (orientation && typeof orientation.lock === 'function') {
      await orientation.lock('landscape');
    }
  } catch {
    // Orientation lock is best effort: the rotate overlay is the fallback.
  }
}

/**
 * Call from a user gesture (first tap / start button): request fullscreen,
 * then ask for landscape orientation. Both failures are caught.
 */
export async function requestImmersive(): Promise<boolean> {
  const ok = await requestFullscreenSafe();
  if (!ok) showFullscreenRefusedHint();
  await lockLandscape();
  return ok;
}

/** Fullscreen button: enter immersive mode, or leave it when already active. */
export async function toggleFullscreen(): Promise<void> {
  const doc = document as FullscreenDocument;
  if (doc.fullscreenElement || doc.webkitFullscreenElement) {
    try {
      if (typeof doc.exitFullscreen === 'function') await doc.exitFullscreen();
      else if (typeof doc.webkitExitFullscreen === 'function') await doc.webkitExitFullscreen();
    } catch {
      // ignore: leaving fullscreen is best effort
    }
    return;
  }
  await requestImmersive();
}

/**
 * Show/hide the rotate overlay. It only appears on a touch device in portrait
 * during an active race, so menus and briefing stay usable in portrait.
 * Returns true when the overlay is shown.
 */
export function syncOrientationOverlay(activeRace: boolean): boolean {
  ensureMobileNodes();
  const show = activeRace && isTouchUi() && isPortraitViewport();
  overlay?.classList.toggle('hidden', !show);
  return show;
}
