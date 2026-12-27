import type { EditorDoc, DocStats } from './document';
import {
  cloneDoc,
  defaultPitConfig,
  docStats,
  docToTrackDef,
  formatLength,
  makeKerbSection,
  makeObject,
  makeSpanObject,
  setStartOffset,
  spanLength,
  validateDoc,
} from './document';
import {
  nearestOnSamples,
  nodeHandles,
  resetNodeHandles,
  sampleAtDistance,
  splineLength,
  wrapDist,
} from '../track/spline';
import { KERB_LABEL, type KerbSide, type KerbStyle, type ObjectType, type TrackObject } from '../types';
import { OBJECT_LIBRARY, librarySpec } from '../track/objects';
import { isTestMode } from '../core/testMode';
import { History } from './history';
import { View2D, type Tool2D } from './view2d';
import { View3D } from './view3d';

export type EditorMode = '2d' | '3d';
export type TransformMode = 'translate' | 'rotate' | 'scale';

export interface TrackEditorOptions {
  root: HTMLElement;
  initial: EditorDoc;
  /** Unsaved draft offered for restore or discard, kept separate from the saved base. */
  draft?: EditorDoc | null;
  draftKey?: string;
  onBack: () => void;
  /** Return false when the save failed, so the draft stays dirty. */
  onSave: (doc: EditorDoc, thenRace: boolean) => boolean | void;
}

export const EDITOR_DRAFT_KEY = 'apexf1.editorDrafts.v2';
export const LEGACY_EDITOR_DRAFT_KEY = 'apexf1.editorDraft.v1';
export const NEW_TRACK_DRAFT_KEY = 'new';

export function trackDraftKey(trackId: string): string {
  return `track:${trackId}`;
}

interface DraftEntry {
  savedAt: number;
  doc: EditorDoc;
}

function validDraftDoc(doc: unknown): doc is EditorDoc {
  if (!doc || typeof doc !== 'object') return false;
  const d = doc as Partial<EditorDoc>;
  return (
    Array.isArray(d.nodes) &&
    d.nodes.length >= 3 &&
    Array.isArray(d.kerbs) &&
    Array.isArray(d.objects)
  );
}

function readDraftMap(): Record<string, DraftEntry> {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(EDITOR_DRAFT_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: Record<string, DraftEntry> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') continue;
      const entry = value as { savedAt?: unknown; doc?: unknown };
      if (!validDraftDoc(entry.doc)) continue;
      out[key] = {
        savedAt: typeof entry.savedAt === 'number' ? entry.savedAt : 0,
        doc: entry.doc,
      };
    }
    return out;
  } catch {
    return {};
  }
}

function writeDraftMap(map: Record<string, DraftEntry>): void {
  if (typeof localStorage === 'undefined') return;
  try {
    if (Object.keys(map).length) localStorage.setItem(EDITOR_DRAFT_KEY, JSON.stringify(map));
    else localStorage.removeItem(EDITOR_DRAFT_KEY);
  } catch {
    /* storage full or disabled: editing still works */
  }
}

function loadLegacyDraft(key: string, savedIds: readonly string[]): EditorDoc | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LEGACY_EDITOR_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt?: unknown; doc?: unknown };
    const doc = parsed?.doc;
    if (!validDraftDoc(doc)) return null;
    const matches = key === NEW_TRACK_DRAFT_KEY ? !savedIds.includes(doc.id) : key === trackDraftKey(doc.id);
    if (!matches) return null;
    const map = readDraftMap();
    map[key] = { savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : Date.now(), doc };
    writeDraftMap(map);
    localStorage.removeItem(LEGACY_EDITOR_DRAFT_KEY);
    return doc;
  } catch {
    return null;
  }
}

/** Autosaved draft of an unsaved Track Studio document, keyed per circuit. */
export function saveEditorDraft(doc: EditorDoc, key = NEW_TRACK_DRAFT_KEY): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const map = readDraftMap();
    map[key] = { savedAt: Date.now(), doc };
    writeDraftMap(map);
  } catch {
    /* storage full or disabled: editing still works */
  }
}

export function loadEditorDraft(
  key = NEW_TRACK_DRAFT_KEY,
  savedIds: readonly string[] = [],
): EditorDoc | null {
  const entry = readDraftMap()[key];
  if (entry) return entry.doc;
  return loadLegacyDraft(key, savedIds);
}

export function clearEditorDraft(key = NEW_TRACK_DRAFT_KEY): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const map = readDraftMap();
    delete map[key];
    writeDraftMap(map);
  } catch {
    /* ignore */
  }
}

export function isEditorDirty(doc: EditorDoc, savedSnapshot: string): boolean {
  return JSON.stringify(doc) !== savedSnapshot;
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => {
    if (c === '&') return '&amp;';
    if (c === '<') return '&lt;';
    if (c === '>') return '&gt;';
    if (c === '"') return '&quot;';
    return '&#39;';
  });
}

function round(v: number, digits = 1): number {
  const f = 10 ** digits;
  return Math.round(v * f) / f;
}

const TOOL_LABELS: Array<{ id: Tool2D; label: string; key: string; title: string }> = [
  { id: 'select', label: 'Select', key: 'V', title: 'Select and drag points, handles, objects and features' },
  { id: 'freehand', label: 'Freehand', key: 'F', title: 'Sketch a closed loop freehand' },
  { id: 'pen', label: 'Add point', key: 'P', title: 'Add control points and keep the curve smooth' },
  { id: 'insert', label: 'Insert', key: 'I', title: 'Insert a control point on the curve' },
  { id: 'kerb', label: 'Kerb', key: 'K', title: 'Drag along the track to author a kerb section' },
  { id: 'start', label: 'Start line', key: 'S', title: 'Place the start/finish line on the track' },
  { id: 'pit', label: 'Pit lane', key: 'T', title: 'Click entry then exit to position the pit lane' },
];

export class TrackEditor {
  private root: HTMLElement;
  private opts: TrackEditorOptions;
  private el: HTMLDivElement;
  doc: EditorDoc;
  selected: string | null = null;
  mode: EditorMode = '2d';
  tool: Tool2D = 'select';
  placement: ObjectType | null = null;
  transformMode: TransformMode = 'translate';
  space: 'world' | 'local' = 'world';
  snapEnabled = true;
  snapSize = 10;
  gridVisible = true;
  private history = new History();
  private stats: DocStats;
  private view2d: View2D;
  private view3d: View3D;
  private statusText = 'Ready';
  private fieldEditOpen = false;
  private fieldEditKey = '';
  private keyHandler: (e: KeyboardEvent) => void;
  private beforeUnloadHandler: (e: BeforeUnloadEvent) => void;
  private savedSnapshot: string;
  private draftTimer: number | null = null;
  private disposed = false;
  private draftKey: string;
  private pendingDraft: EditorDoc | null;

  constructor(opts: TrackEditorOptions) {
    this.opts = opts;
    this.root = opts.root;
    this.draftKey = opts.draftKey ?? NEW_TRACK_DRAFT_KEY;
    this.pendingDraft = opts.draft ? cloneDoc(opts.draft) : null;
    this.doc = cloneDoc(opts.initial);
    this.savedSnapshot = JSON.stringify(this.doc);
    this.stats = docStats(this.doc);
    this.el = document.createElement('div');
    this.el.className = 'editor-root';
    this.el.innerHTML = this.shellHtml();
    this.root.appendChild(this.el);

    const canvas = this.el.querySelector<HTMLCanvasElement>('#ed-2d-canvas')!;
    this.view2d = new View2D(canvas, {
      getDoc: () => this.doc,
      getStats: () => this.stats,
      getSelected: () => this.selected,
      getSnap: () => ({ enabled: this.snapEnabled, size: this.snapSize }),
      is3D: () => this.mode === '3d',
      beginEdit: () => this.beginEdit(),
      commitEdit: () => this.commitEdit(),
      cancelEdit: () => this.history.cancel(),
      select: (key) => this.select(key),
      requestRefresh: () => this.onLiveChange(),
      toolChanged: (tool) => {
        this.tool = tool;
        this.syncToolButtons();
      },
      status: (text) => this.setStatus(text),
    });

    const container3d = this.el.querySelector<HTMLElement>('#ed-3d-view')!;
    this.view3d = new View3D(container3d, {
      getDoc: () => this.doc,
      getStats: () => this.stats,
      getSelected: () => this.selected,
      getSnap: () => ({ enabled: this.snapEnabled, size: this.snapSize }),
      is3D: () => this.mode === '3d',
      beginEdit: () => this.beginEdit(),
      commitEdit: () => this.commitEdit(),
      select: (key) => this.select(key),
      requestRefresh: () => this.onLiveChange(),
      getPlacement: () => this.placement,
      placeObject: (type, x, z) => this.placeObjectAt(type, x, z),
      status: (text) => this.setStatus(text),
    });

    this.bindToolbar();
    this.bindProps();
    this.keyHandler = (e) => this.onKey(e);
    window.addEventListener('keydown', this.keyHandler);
    this.beforeUnloadHandler = (e) => {
      if (!this.isDirty()) return;
      // Flush the draft, then let the browser ask before leaving the page.
      // A pending draft offer must not be overwritten.
      if (this.draftTimer !== null) {
        window.clearTimeout(this.draftTimer);
        this.draftTimer = null;
      }
      if (!this.pendingDraft) saveEditorDraft(this.doc, this.draftKey);
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', this.beforeUnloadHandler);
    this.view2d.setTool('select');
    this.view3d.setTransformMode(this.transformMode);
    this.view3d.setSpace(this.space);
    this.view3d.setSnap(this.snapEnabled, this.snapSize);
    this.refreshAll();
    this.renderDraftBanner();
    this.setStatus(
      this.pendingDraft
        ? 'Unsaved draft found for this circuit. Restore it or discard it.'
        : 'Draw or edit the circuit, then switch to 3D to place scenery.',
    );
    if (isTestMode()) (window as unknown as { __trackEditor?: TrackEditor }).__trackEditor = this;
  }

  // ------------------------------------------------------------------ HTML
  private shellHtml(): string {
    const tools = TOOL_LABELS.map(
      (t) =>
        `<button class="ed-btn ed-tool" data-tool="${t.id}" title="${esc(t.title)}">${esc(t.label)}<kbd>${t.key}</kbd></button>`,
    ).join('');
    const library = OBJECT_LIBRARY.map(
      (spec) =>
        `<button class="ed-lib-item" data-place="${spec.type}" title="Place ${esc(spec.label)}">${esc(spec.label)}${
          spec.supportsSpan ? '<small>SPAN</small>' : ''
        }</button>`,
    ).join('');
    return `
      <header class="ed-top">
        <div class="ed-brand">
          <span class="ed-logo">TRACK STUDIO</span>
          <input class="ed-name" id="ed-name" maxlength="28" value="${esc(this.doc.name)}" aria-label="Circuit name" />
        </div>
        <div class="ed-topgroup ed-viewgroup">
          <button class="ed-btn active" data-view="2d">2D</button>
          <button class="ed-btn" data-view="3d">3D</button>
        </div>
        <div class="ed-topgroup ed-2d-only">${tools}</div>
        <div class="ed-topgroup ed-3d-only">
          <button class="ed-btn active" data-tmode="translate" title="Move (W)">Move</button>
          <button class="ed-btn" data-tmode="rotate" title="Rotate (E)">Rotate</button>
          <button class="ed-btn" data-tmode="scale" title="Scale (R)">Scale</button>
          <button class="ed-btn" data-space="world">Global</button>
          <button class="ed-btn" data-space="local">Local</button>
        </div>
        <div class="ed-topgroup ed-historygroup">
          <button class="ed-btn" data-action="undo" title="Undo (Ctrl+Z)">Undo</button>
          <button class="ed-btn" data-action="redo" title="Redo (Ctrl+Y)">Redo</button>
        </div>
        <div class="ed-topgroup">
          <button class="ed-btn active" data-action="grid" title="Show grid">Grid</button>
          <button class="ed-btn active" data-action="snap" title="Snap to grid (G)">Snap</button>
          <select class="ed-select" id="ed-snap-size" title="Snap size">
            <option value="5">5 m</option>
            <option value="10" selected>10 m</option>
            <option value="25">25 m</option>
            <option value="50">50 m</option>
          </select>
          <button class="ed-btn" data-action="fit" title="Frame circuit">Fit</button>
        </div>
        <div class="ed-topgroup ed-savegroup">
          <button class="ed-btn" data-action="back">Back</button>
          <button class="ed-btn" data-action="save">Save</button>
          <button class="ed-btn primary" data-action="save-race">Save &amp; Race</button>
        </div>
      </header>
      <div class="ed-body">
        <aside class="ed-left">
          <div class="ed-panel-title">OBJECT LIBRARY</div>
          <div class="ed-hintline">Pick an object, then click the 3D ground to place it.</div>
          <div class="ed-lib">${library}</div>
          <div class="ed-panel-title">KERB SECTIONS</div>
          <div id="ed-kerb-list" class="ed-list"></div>
          <div class="ed-hintline">Use the Kerb tool (K) in 2D and drag along a corner.</div>
          <div class="ed-panel-title">VIEW</div>
          <div class="ed-hintline">2D: wheel zoom, middle/right drag pan. 3D: drag orbit, right-drag pan, wheel zoom. Click objects to select.</div>
        </aside>
        <main class="ed-viewport" id="ed-viewport">
          <div class="ed-2d-wrap" id="ed-2d-wrap">
            <canvas id="ed-2d-canvas"></canvas>
          </div>
          <div class="ed-3d-wrap hidden" id="ed-3d-view"></div>
          <div class="ed-draft hidden" id="ed-draft">
            <span>UNSAVED DRAFT FOUND</span>
            <button class="ed-btn primary" data-action="restore-draft">Restore</button>
            <button class="ed-btn danger" data-action="discard-draft">Discard</button>
          </div>
          <div class="ed-status" id="ed-status"></div>
          <div class="ed-placement hidden" id="ed-placement"></div>
        </main>
        <aside class="ed-right">
          <div class="ed-panel-title">HIERARCHY</div>
          <div id="ed-tree" class="ed-tree"></div>
          <div class="ed-panel-title">PROPERTIES</div>
          <div id="ed-props" class="ed-props"></div>
          <div class="ed-panel-title">VALIDATION</div>
          <div id="ed-validation" class="ed-validation"></div>
        </aside>
      </div>
      <footer class="ed-bottom" id="ed-bottom"></footer>
    `;
  }

  // ---------------------------------------------------------------- toolbar
  private bindToolbar(): void {
    this.el.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement;
      const viewBtn = target.closest<HTMLElement>('[data-view]');
      if (viewBtn) {
        this.setMode(viewBtn.dataset.view as EditorMode);
        return;
      }
      const toolBtn = target.closest<HTMLElement>('[data-tool]');
      if (toolBtn) {
        this.setTool(toolBtn.dataset.tool as Tool2D);
        return;
      }
      const tmode = target.closest<HTMLElement>('[data-tmode]');
      if (tmode) {
        this.transformMode = tmode.dataset.tmode as TransformMode;
        this.view3d.setTransformMode(this.transformMode);
        this.syncTransformButtons();
        return;
      }
      const spaceBtn = target.closest<HTMLElement>('[data-space]');
      if (spaceBtn) {
        this.space = spaceBtn.dataset.space === 'local' ? 'local' : 'world';
        this.view3d.setSpace(this.space);
        this.syncTransformButtons();
        return;
      }
      const placeBtn = target.closest<HTMLElement>('[data-place]');
      if (placeBtn) {
        const type = placeBtn.dataset.place as ObjectType;
        this.setPlacement(this.placement === type ? null : type);
        return;
      }
      const actBtn = target.closest<HTMLElement>('[data-action]');
      if (actBtn) {
        this.handleAction(actBtn.dataset.action ?? '');
        return;
      }
      const delObj = target.closest<HTMLElement>('[data-delete-object]');
      if (delObj) {
        const id = delObj.dataset.deleteObject!;
        this.applyDocChange(() => {
          this.doc.objects = this.doc.objects.filter((o) => o.id !== id);
        });
        if (this.selected === `obj:${id}`) this.select(null);
        return;
      }
      const delKerb = target.closest<HTMLElement>('[data-delete-kerb]');
      if (delKerb) {
        const id = delKerb.dataset.deleteKerb!;
        this.applyDocChange(() => {
          this.doc.kerbs = this.doc.kerbs.filter((k) => k.id !== id);
        });
        if (this.selected === `kerb:${id}`) this.select(null);
        return;
      }
      const selItem = target.closest<HTMLElement>('[data-select]');
      if (selItem) {
        this.select(selItem.dataset.select ?? null);
        return;
      }
    });
    const nameInput = this.el.querySelector<HTMLInputElement>('#ed-name')!;
    nameInput.addEventListener('focus', () => {
      if (this.blockDraftPending()) return;
      this.beginEdit();
      this.fieldEditOpen = true;
      this.fieldEditKey = 'name';
    });
    nameInput.addEventListener('input', () => {
      if (this.blockDraftPending()) {
        nameInput.value = this.doc.name;
        return;
      }
      this.doc.name = nameInput.value.slice(0, 28);
    });
    nameInput.addEventListener('change', () => {
      if (this.blockDraftPending()) {
        nameInput.value = this.doc.name;
        return;
      }
      this.doc.name = nameInput.value.trim().slice(0, 28) || 'MY CIRCUIT';
      nameInput.value = this.doc.name;
      this.commitEdit();
    });
    const snapSel = this.el.querySelector<HTMLSelectElement>('#ed-snap-size')!;
    snapSel.addEventListener('change', () => {
      this.snapSize = Number(snapSel.value) || 10;
      this.view3d.setSnap(this.snapEnabled, this.snapSize);
    });
  }

  private handleAction(action: string): void {
    if (action === 'undo') return this.undo();
    if (action === 'redo') return this.redo();
    if (action === 'grid') {
      this.gridVisible = !this.gridVisible;
      this.el.querySelector('[data-action="grid"]')?.classList.toggle('active', this.gridVisible);
      this.view3d.setGridVisible(this.gridVisible);
      this.view2d.requestRender();
      return;
    }
    if (action === 'snap') {
      this.snapEnabled = !this.snapEnabled;
      this.el.querySelector('[data-action="snap"]')?.classList.toggle('active', this.snapEnabled);
      this.view3d.setSnap(this.snapEnabled, this.snapSize);
      return;
    }
    if (action === 'fit') {
      if (this.mode === '2d') this.view2d.fit();
      else this.view3d.frameCircuit();
      return;
    }
    if (action === 'restore-draft') {
      this.restoreDraft();
      return;
    }
    if (action === 'discard-draft') {
      this.discardDraft();
      return;
    }
    if (action === 'back') {
      if (this.isDirty() && !window.confirm('Discard unsaved changes to this circuit?')) return;
      if (this.isDirty()) clearEditorDraft(this.draftKey);
      this.opts.onBack();
      return;
    }
    if (action === 'save' || action === 'save-race') {
      if (this.blockDraftPending()) return;
      const check = validateDoc(this.doc, this.stats);
      if (!check.ok) {
        this.setStatus('Fix validation errors before saving.');
        this.renderValidation(check);
        return;
      }
      const result = this.opts.onSave(this.doc, action === 'save-race');
      if (result !== false) this.markSaved();
      return;
    }
    if (action === 'reset-handles') {
      if (!this.selected?.startsWith('node:')) return;
      const idx = Number(this.selected.slice(5));
      this.applyDocChange(() => {
        this.doc.nodes = resetNodeHandles(this.doc.nodes, idx);
      });
      return;
    }
    if (action === 'delete-node') {
      this.deleteSelected();
      return;
    }
    if (action === 'face-track') {
      if (!this.selected?.startsWith('obj:')) return;
      const obj = this.doc.objects.find((o) => o.id === this.selected!.slice(4));
      if (!obj) return;
      const hit = nearestOnSamples(this.stats.samples, obj.x, obj.z);
      if (!hit) return;
      this.applyDocChange(() => {
        obj.rotY = Math.atan2(hit.x - obj.x, hit.z - obj.z);
      }, true);
      return;
    }
    if (action === 'delete-object') {
      this.deleteSelected();
      return;
    }
    if (action === 'auto-pit') {
      this.applyDocChange(() => {
        this.doc.pit = defaultPitConfig(this.stats.length, this.doc.width);
      });
      return;
    }
  }

  private syncToolButtons(): void {
    this.el.querySelectorAll<HTMLElement>('[data-tool]').forEach((b) =>
      b.classList.toggle('active', b.dataset.tool === this.tool),
    );
  }

  private syncTransformButtons(): void {
    this.el.querySelectorAll<HTMLElement>('[data-tmode]').forEach((b) =>
      b.classList.toggle('active', b.dataset.tmode === this.transformMode),
    );
    this.el.querySelectorAll<HTMLElement>('[data-space]').forEach((b) =>
      b.classList.toggle('active', b.dataset.space === this.space),
    );
  }

  private syncPlacementUi(): void {
    this.el.querySelectorAll<HTMLElement>('[data-place]').forEach((b) =>
      b.classList.toggle('active', b.dataset.place === this.placement),
    );
    const banner = this.el.querySelector<HTMLElement>('#ed-placement')!;
    if (this.placement) {
      const spec = librarySpec(this.placement);
      banner.textContent = `PLACING ${spec.label.toUpperCase()} · CLICK THE GROUND · ESC TO CANCEL`;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  setPlacement(type: ObjectType | null): void {
    this.placement = type;
    if (type && this.mode !== '3d') this.setMode('3d');
    this.syncPlacementUi();
    this.view3d.updateGhost();
    if (type) this.setStatus(`Click the 3D ground to place ${librarySpec(type).label}.`);
  }

  // --------------------------------------------------------------- editing
  private blockDraftPending(): boolean {
    if (!this.pendingDraft) return false;
    this.setStatus('Restore or discard the unsaved draft first.');
    return true;
  }

  beginEdit(): void {
    if (this.blockDraftPending()) return;
    if (this.fieldEditOpen) return;
    this.history.begin(this.doc, this.selected);
  }

  commitEdit(): void {
    if (this.pendingDraft) {
      if (this.fieldEditOpen) {
        this.fieldEditOpen = false;
        this.fieldEditKey = '';
      }
      this.refreshAll();
      return;
    }
    if (this.fieldEditOpen) {
      this.fieldEditOpen = false;
      this.fieldEditKey = '';
    }
    if (this.history.commit(this.doc, this.selected)) {
      this.setStatus('Edited.');
      this.queueDraft();
    }
    this.refreshAll();
  }

  private applyDocChange(mutate: () => void, live3dRebuild = false): void {
    if (this.blockDraftPending()) return;
    this.history.begin(this.doc, this.selected);
    mutate();
    this.stats = docStats(this.doc);
    this.history.commit(this.doc, this.selected);
    this.queueDraft();
    this.refreshAll();
    this.view2d.requestRender();
    if (this.mode === '3d') {
      if (live3dRebuild) this.view3d.rebuild();
      else this.view3d.rebuild();
    }
  }

  onLiveChange(): void {
    this.stats = docStats(this.doc);
    this.updateBottom();
    const check = validateDoc(this.doc, this.stats);
    this.renderValidation(check);
    this.view2d.requestRender();
    if (this.isDirty()) this.queueDraft();
  }

  private isDirty(): boolean {
    return isEditorDirty(this.doc, this.savedSnapshot);
  }

  private queueDraft(): void {
    if (this.pendingDraft) return;
    if (this.draftTimer !== null) window.clearTimeout(this.draftTimer);
    this.draftTimer = window.setTimeout(() => {
      this.draftTimer = null;
      if (this.disposed) return;
      this.syncDraft();
    }, 250);
  }

  private syncDraft(): void {
    if (this.pendingDraft) return;
    if (this.isDirty()) saveEditorDraft(this.doc, this.draftKey);
    else clearEditorDraft(this.draftKey);
  }

  private renderDraftBanner(): void {
    const banner = this.el.querySelector<HTMLElement>('#ed-draft');
    const locked = !!this.pendingDraft;
    this.el.classList.toggle('draft-pending', locked);
    const nameInput = this.el.querySelector<HTMLInputElement>('#ed-name');
    if (nameInput) nameInput.disabled = locked;
    if (!banner) return;
    banner.classList.toggle('hidden', !this.pendingDraft);
  }

  private restoreDraft(): void {
    if (!this.pendingDraft) return;
    // Keep the saved base in history so undo can return to it and clear the draft.
    this.history.begin(this.doc, this.selected);
    this.doc = cloneDoc(this.pendingDraft);
    this.pendingDraft = null;
    this.stats = docStats(this.doc);
    this.history.commit(this.doc, this.selected);
    this.refreshAll();
    this.view2d.requestRender();
    if (this.mode === '3d') this.view3d.rebuild();
    this.renderDraftBanner();
    this.syncDraft();
    this.setStatus('Restored unsaved draft.');
  }

  private discardDraft(): void {
    this.pendingDraft = null;
    clearEditorDraft(this.draftKey);
    this.renderDraftBanner();
    this.setStatus('Draft discarded.');
  }

  private markSaved(): void {
    const wasNewTrack = this.draftKey === NEW_TRACK_DRAFT_KEY;
    this.savedSnapshot = JSON.stringify(this.doc);
    if (this.draftTimer !== null) {
      window.clearTimeout(this.draftTimer);
      this.draftTimer = null;
    }
    // Never clear a pending draft offer on save.
    if (this.pendingDraft) return;
    if (wasNewTrack) {
      // The track now has an id: move later drafts off the shared New Track slot.
      clearEditorDraft(this.draftKey);
      this.draftKey = trackDraftKey(this.doc.id);
    }
    clearEditorDraft(this.draftKey);
  }

  select(key: string | null): void {
    this.selected = key;
    this.view3d.setSelected(key);
    this.view2d.requestRender();
    this.renderHierarchy();
    this.renderProps();
    this.renderValidation(validateDoc(this.doc, this.stats));
  }

  /** Show a short message in the editor status bar. */
  notify(text: string): void {
    this.setStatus(text);
  }

  dispose(): void {
    this.disposed = true;
    if (this.draftTimer !== null) {
      window.clearTimeout(this.draftTimer);
      this.draftTimer = null;
    }
    window.removeEventListener('keydown', this.keyHandler);
    window.removeEventListener('beforeunload', this.beforeUnloadHandler);
    this.view3d.dispose();
    const hook = window as unknown as { __trackEditor?: TrackEditor };
    if (hook.__trackEditor === this) delete hook.__trackEditor;
    this.el.remove();
  }

  private deleteSelected(): void {
    if (this.blockDraftPending()) return;
    if (this.mode === '2d' && this.selected?.startsWith('node:')) {
      if (this.view2d.deleteSelected()) this.refreshAll();
      return;
    }
    const key = this.selected;
    if (!key) return;
    if (key.startsWith('node:')) {
      if (this.doc.nodes.length <= 3) {
        this.setStatus('A circuit needs at least 3 control points.');
        return;
      }
      const idx = Number(key.slice(5));
      this.applyDocChange(() => this.doc.nodes.splice(idx, 1));
      this.select(null);
      return;
    }
    if (key.startsWith('obj:')) {
      const id = key.slice(4);
      this.applyDocChange(() => {
        this.doc.objects = this.doc.objects.filter((o) => o.id !== id);
      });
      this.select(null);
      return;
    }
    if (key.startsWith('kerb:')) {
      const id = key.slice(5);
      this.applyDocChange(() => {
        this.doc.kerbs = this.doc.kerbs.filter((k) => k.id !== id);
      });
      this.select(null);
    }
  }

  undo(): void {
    if (this.blockDraftPending()) return;
    const snap = this.history.undo(this.doc, this.selected);
    if (!snap) {
      this.setStatus('Nothing to undo.');
      return;
    }
    this.doc = snap.doc;
    this.selected = snap.selection ?? null;
    this.stats = docStats(this.doc);
    this.refreshAll();
    this.view2d.requestRender();
    if (this.mode === '3d') this.view3d.rebuild();
    this.syncDraft();
    this.setStatus('Undo.');
  }

  redo(): void {
    if (this.blockDraftPending()) return;
    const snap = this.history.redo(this.doc, this.selected);
    if (!snap) {
      this.setStatus('Nothing to redo.');
      return;
    }
    this.doc = snap.doc;
    this.selected = snap.selection ?? null;
    this.stats = docStats(this.doc);
    this.refreshAll();
    this.view2d.requestRender();
    if (this.mode === '3d') this.view3d.rebuild();
    this.syncDraft();
    this.setStatus('Redo.');
  }

  private placeObjectAt(type: ObjectType, x: number, z: number): void {
    if (this.blockDraftPending()) return;
    const spec = librarySpec(type);
    const hit = nearestOnSamples(this.stats.samples, x, z);
    const hw = this.doc.width / 2;
    let obj: TrackObject;
    const spanTypes: ObjectType[] = ['bridge', 'tunnel', 'grandstand'];
    if (spanTypes.includes(type)) {
      const start = hit ? hit.dist : 0;
      const len = type === 'bridge' ? 60 : type === 'tunnel' ? 70 : 45;
      let lateral = 0;
      if (type === 'grandstand') {
        const sign = hit && hit.lateral < 0 ? -1 : 1;
        lateral = sign * (hw + 15);
      }
      obj = makeSpanObject(type, start, wrapDist(start + len, this.stats.length), lateral);
      obj.width = spec.defaults.width;
      obj.height = spec.defaults.height;
      if (type === 'grandstand') {
        obj.width = 12;
        obj.height = 9;
        obj.length = 20;
      }
    } else {
      obj = makeObject(type, x, z, {
        width: spec.defaults.width,
        length: spec.defaults.length,
        height: spec.defaults.height,
      });
      if (hit) obj.rotY = Math.atan2(hit.x - x, hit.z - z);
      else if (type === 'tree' || type === 'water') obj.rotY = 0;
    }
    this.placement = null;
    this.syncPlacementUi();
    this.applyDocChange(() => {
      this.doc.objects.push(obj);
    });
    this.view3d.updateGhost();
    this.select(`obj:${obj.id}`);
    this.setStatus(`${spec.label} placed. Use the gizmo or properties to move, rotate and scale.`);
  }

  // -------------------------------------------------------------- panels
  refreshAll(): void {
    this.stats = docStats(this.doc);
    this.updateBottom();
    this.renderHierarchy();
    this.renderKerbList();
    this.renderProps();
    this.renderValidation(validateDoc(this.doc, this.stats));
    this.syncUndoButtons();
    this.syncToolButtons();
    this.syncTransformButtons();
    this.view2d.requestRender();
  }

  private updateBottom(): void {
    const s = this.stats;
    const minR = s.minRadius > 0 ? `${Math.round(s.minRadius)} m` : '—';
    const smoothDeg = (s.smoothBreak * 180) / Math.PI;
    const bottom = this.el.querySelector<HTMLElement>('#ed-bottom')!;
    bottom.innerHTML = `
      <span><b>LENGTH</b> ${formatLength(s.length)}</span>
      <span><b>NODES</b> ${s.nodes}</span>
      <span><b>CORNERS</b> ${s.corners}</span>
      <span><b>WIDTH</b> ${s.width} m</span>
      <span><b>MIN RADIUS</b> ${minR}</span>
      <span><b>SMOOTHNESS</b> ${smoothDeg.toFixed(0)}°</span>
      <span><b>KERBS</b> ${this.doc.kerbs.length}</span>
      <span><b>OBJECTS</b> ${this.doc.objects.length}</span>
      <span class="ed-bottom-state">${esc(this.statusText)}</span>
    `;
  }

  private setStatus(text: string): void {
    this.statusText = text;
    const el = this.el.querySelector<HTMLElement>('#ed-status');
    if (el) el.textContent = text;
    const bottomState = this.el.querySelector<HTMLElement>('.ed-bottom-state');
    if (bottomState) bottomState.textContent = text;
  }

  private syncUndoButtons(): void {
    this.el
      .querySelector<HTMLButtonElement>('[data-action="undo"]')
      ?.toggleAttribute('disabled', !this.history.canUndo());
    this.el
      .querySelector<HTMLButtonElement>('[data-action="redo"]')
      ?.toggleAttribute('disabled', !this.history.canRedo());
  }

  private renderHierarchy(): void {
    const tree = this.el.querySelector<HTMLElement>('#ed-tree')!;
    const rows: string[] = [];
    const sel = this.selected;
    const row = (key: string, label: string, extra = '') =>
      `<div class="ed-tree-row${sel === key ? ' active' : ''}" data-select="${esc(key)}"><span>${esc(label)}</span>${extra && extra.startsWith('<button') ? extra : esc(extra)}</div>`;
    rows.push(`<div class="ed-tree-head">CIRCUIT</div>`);
    rows.push(row('start', 'Start / Finish'));
    rows.push(row('pit-entry', 'Pit entry'));
    rows.push(row('pit-exit', 'Pit exit'));
    for (const k of this.doc.kerbs) {
      rows.push(row(`kerb:${k.id}`, `Kerb · ${KERB_LABEL[k.style]}`, `<button class="ed-mini" data-delete-kerb="${esc(k.id)}" title="Delete kerb">×</button>`));
    }
    rows.push(`<div class="ed-tree-head">SCENERY</div>`);
    if (!this.doc.objects.length) {
      rows.push(`<div class="ed-tree-empty">No objects yet. Pick one from the library.</div>`);
    }
    const counts: Record<string, number> = {};
    for (const o of this.doc.objects) {
      counts[o.type] = (counts[o.type] ?? 0) + 1;
      const spec = librarySpec(o.type);
      const extra = o.span ? `span ${Math.round(spanLength(o))}m` : '';
      rows.push(
        row(
          `obj:${o.id}`,
          `${spec.label} ${counts[o.type]}${extra ? ` · ${extra}` : ''}`,
          `<button class="ed-mini" data-delete-object="${esc(o.id)}" title="Delete object">×</button>`,
        ),
      );
    }
    tree.innerHTML = rows.join('');
  }

  private renderKerbList(): void {
    const list = this.el.querySelector<HTMLElement>('#ed-kerb-list')!;
    if (!this.doc.kerbs.length) {
      list.innerHTML = `<div class="ed-tree-empty">No kerb sections. Automatic kerbs are used.</div>`;
      return;
    }
    list.innerHTML = this.doc.kerbs
      .map((k) => {
        const from = Math.round(k.from * 100);
        const to = Math.round(k.to * 100);
        return `<button class="ed-kerb-item${this.selected === `kerb:${k.id}` ? ' active' : ''}" data-select="kerb:${esc(k.id)}">
          <span>${KERB_LABEL[k.style]}</span><small>${k.sides} · ${k.width.toFixed(1)}m · ${from}%–${to}%</small>
        </button>`;
      })
      .join('');
  }

  private propField(label: string, unit: string, prop: string, value: number | string, opts?: { min?: number; max?: number; step?: number; type?: string }): string {
    return `<label class="ed-field"><span>${esc(label)}${unit ? ` <em>${esc(unit)}</em>` : ''}</span>
      <input data-prop="${esc(prop)}" type="${opts?.type ?? 'number'}" value="${esc(String(value))}"
        ${opts?.min !== undefined ? `min="${opts.min}"` : ''}
        ${opts?.max !== undefined ? `max="${opts.max}"` : ''}
        ${opts?.step !== undefined ? `step="${opts.step}"` : ''} /></label>`;
  }

  private renderProps(): void {
    const box = this.el.querySelector<HTMLElement>('#ed-props')!;
    const key = this.selected;
    if (key?.startsWith('node:')) {
      const idx = Number(key.slice(5));
      const n = this.doc.nodes[idx];
      if (!n) {
        box.innerHTML = `<div class="ed-empty">Select a control point.</div>`;
        return;
      }
      const h = this.doc.nodes.length;
      box.innerHTML = `
        <div class="ed-prop-title">CONTROL POINT ${idx + 1} / ${h}</div>
        ${this.propField('Position X', 'm', 'node-x', round(n.x, 2))}
        ${this.propField('Position Z', 'm', 'node-z', round(n.z, 2))}
        <div class="ed-propsub">${n.broken ? 'Broken tangent handles' : 'Smooth tangent handles (C1 continuous)'}</div>
        <div class="ed-btnrow">
          <button class="ed-btn" data-action="reset-handles">Reset handles</button>
          <button class="ed-btn danger" data-action="delete-node">Delete point</button>
        </div>
        <div class="ed-hintline">Drag the yellow handles on the 2D canvas to shape the curve. Hold Alt to break the tangent.</div>
      `;
      return;
    }
    if (key === 'start') {
      box.innerHTML = `
        <div class="ed-prop-title">START / FINISH</div>
        <div class="ed-hintline">Start line sits at 0 m and is placed across the track. Use the Start line tool (S) or drag the pink marker in 2D.</div>
        ${this.propField('Lap length', 'm', 'readonly-length', round(this.stats.length, 1), { type: 'text' })}
      `;
      return;
    }
    if (key === 'pit-entry' || key === 'pit-exit') {
      const total = Math.max(1, this.stats.length);
      const entry = round(wrapDist(this.doc.pit.entry, total), 1);
      const exit = round(wrapDist(this.doc.pit.exit, total), 1);
      const spanM = (() => {
        let d = exit - entry;
        if (d <= 0) d += total;
        return d;
      })();
      box.innerHTML = `
        <div class="ed-prop-title">PIT LANE</div>
        ${this.propField('Entry', 'm from start', 'pit-entry', entry, { min: 0, step: 1 })}
        ${this.propField('Exit / rejoin', 'm from start', 'pit-exit', exit, { min: 0, step: 1 })}
        ${this.propField('Lane length', 'm', 'readonly-pitlen', round(spanM, 1), { type: 'text' })}
        ${this.propField('Outer edge offset', 'm', 'pit-outer', round(this.doc.pit.outer, 1), { min: 4, step: 0.5 })}
        ${this.propField('Inner edge offset', 'm (0 = auto)', 'pit-inner', this.doc.pit.inner ?? 0, { min: 0, step: 0.5 })}
        <div class="ed-btnrow">
          <button class="ed-btn" data-action="auto-pit">Default pit layout</button>
        </div>
        <div class="ed-hintline">Use the Pit lane tool (T) to click entry then exit directly on the track. Cars use this exact geometry in the race.</div>
      `;
      return;
    }
    if (key?.startsWith('kerb:')) {
      const sec = this.doc.kerbs.find((k) => k.id === key.slice(5));
      if (!sec) {
        box.innerHTML = `<div class="ed-empty">Kerb section not found.</div>`;
        return;
      }
      const sides: KerbSide[] = ['left', 'right', 'both'];
      const styles: KerbStyle[] = ['redwhite', 'bluewhite', 'yellowblack'];
      box.innerHTML = `
        <div class="ed-prop-title">KERB SECTION</div>
        <label class="ed-field"><span>Sides</span><select data-prop="kerb-sides">
          ${sides.map((s) => `<option value="${s}"${s === sec.sides ? ' selected' : ''}>${s.toUpperCase()}</option>`).join('')}
        </select></label>
        <label class="ed-field"><span>Style</span><select data-prop="kerb-style">
          ${styles.map((s) => `<option value="${s}"${s === sec.style ? ' selected' : ''}>${KERB_LABEL[s]}</option>`).join('')}
        </select></label>
        ${this.propField('Width', 'm', 'kerb-width', round(sec.width, 2), { min: 0.4, max: 4, step: 0.1 })}
        <div class="ed-hintline">Section covers ${(Math.abs(sec.to - sec.from) * 100).toFixed(0)}% of the lap, following the real track curvature.</div>
        <div class="ed-btnrow"><button class="ed-btn danger" data-action="delete-object">Delete kerb</button></div>
      `;
      return;
    }
    if (key?.startsWith('obj:')) {
      const obj = this.doc.objects.find((o) => o.id === key.slice(4));
      if (!obj) {
        box.innerHTML = `<div class="ed-empty">Object not found.</div>`;
        return;
      }
      const spec = librarySpec(obj.type);
      if (obj.span) {
        box.innerHTML = `
          <div class="ed-prop-title">${esc(spec.label.toUpperCase())} · TRACK SPAN</div>
          ${this.propField('Start', 'm from start', 'span-from', round(wrapDist(obj.span.from, this.stats.length), 1), { step: 1 })}
          ${this.propField('End', 'm from start', 'span-to', round(wrapDist(obj.span.to, this.stats.length), 1), { step: 1 })}
          ${this.propField('Length', 'm', 'span-length', round(spanLength(obj), 1), { min: 2, step: 1 })}
          ${this.propField('Lateral offset', 'm', 'span-lateral', round(obj.span.lateral, 1), { step: 0.5 })}
          ${this.propField('Width', 'm', 'obj-width', round(obj.width, 1), { min: 4, step: 0.5 })}
          ${this.propField('Height', 'm', 'obj-height', round(obj.height, 1), { min: 1, step: 0.5 })}
          <div class="ed-hintline">Orientation follows the track direction. Drag the yellow/green end handles in 3D (or 2D) to stretch the span.</div>
          <div class="ed-btnrow"><button class="ed-btn danger" data-action="delete-object">Delete object</button></div>
        `;
        return;
      }
      const rotDeg = (obj.rotY * 180) / Math.PI;
      box.innerHTML = `
        <div class="ed-prop-title">${esc(spec.label.toUpperCase())}</div>
        ${this.propField('Position X', 'm', 'obj-x', round(obj.x, 1), { step: 0.5 })}
        ${this.propField('Position Z', 'm', 'obj-z', round(obj.z, 1), { step: 0.5 })}
        ${this.propField('Height offset', 'm', 'obj-y', round(obj.y ?? 0, 1), { step: 0.5 })}
        ${this.propField('Rotation', 'deg', 'obj-rot', round(rotDeg, 1), { step: 1 })}
        ${this.propField('Width', 'm', 'obj-width', round(obj.width, 1), { min: 0.5, step: 0.5 })}
        ${this.propField('Length', 'm', 'obj-length', round(obj.length, 1), { min: 0.5, step: 0.5 })}
        ${this.propField('Height', 'm', 'obj-height', round(obj.height, 1), { min: 0.5, step: 0.5 })}
        <div class="ed-propsub">Transform scale</div>
        <div class="ed-three">
          ${this.propField('X', '', 'obj-sx', round(obj.sx, 2), { step: 0.05 })}
          ${this.propField('Y', '', 'obj-sy', round(obj.sy, 2), { step: 0.05 })}
          ${this.propField('Z', '', 'obj-sz', round(obj.sz, 2), { step: 0.05 })}
        </div>
        <div class="ed-btnrow">
          <button class="ed-btn" data-action="face-track">Face track</button>
          <button class="ed-btn danger" data-action="delete-object">Delete</button>
        </div>
        <div class="ed-hintline">Select in the 3D viewport and drag the move / rotate / scale gizmo. Properties stay in sync.</div>
      `;
      return;
    }
    // no selection: track properties
    const env = this.doc.environment;
    const barrier = env?.barrierStyle ?? 'armco';
    const barrierOpts: Array<[string, string]> = [
      ['armco', 'Armco'],
      ['concrete', 'Concrete'],
      ['tecpro', 'TecPro'],
      ['street', 'Street'],
    ];
    box.innerHTML = `
      <div class="ed-prop-title">CIRCUIT</div>
      ${this.propField('Track width', 'm', 'width', this.doc.width, { min: 8, max: 40, step: 0.5 })}
      <div class="ed-propsub">${this.stats.nodes} control points · closed loop · spline C1 continuity</div>
      <div class="ed-hintline">Select a control point, kerb, start line, pit marker or scenery object to edit it.</div>
      ${this.propField('Lap length', 'm', 'readonly-length', round(this.stats.length, 1), { type: 'text' })}
      <div class="ed-prop-title">ENVIRONMENT</div>
      <label class="ed-field"><span>Barriers</span><select data-prop="env-barrier">
        ${barrierOpts.map(([v, l]) => `<option value="${v}"${barrier === v ? ' selected' : ''}>${l}</option>`).join('')}
      </select></label>
      ${this.propField('Runoff', 'm', 'env-runoff', env?.runoffWidth ?? 6, { min: 2, max: 22, step: 0.5 })}
      ${this.propField('Elevation', '×', 'env-elevation', env?.elevationScale ?? 1, { min: 0.35, max: 2.5, step: 0.05 })}
    `;
  }

  private renderValidation(v: { ok: boolean; errors: string[]; warnings: string[] }): void {
    const box = this.el.querySelector<HTMLElement>('#ed-validation')!;
    if (!box) return;
    if (v.ok && !v.warnings.length) {
      box.innerHTML = `<div class="ed-valid ok">Ready to save and race.</div>`;
      return;
    }
    const rows: string[] = [];
    if (v.ok) rows.push(`<div class="ed-valid ok">Valid circuit.</div>`);
    for (const e of v.errors) rows.push(`<div class="ed-valid err">${esc(e)}</div>`);
    for (const w of v.warnings) rows.push(`<div class="ed-valid warn">${esc(w)}</div>`);
    box.innerHTML = rows.join('');
  }

  // ----------------------------------------------------------- property input
  private bindProps(): void {
    const props = this.el.querySelector<HTMLElement>('#ed-props')!;
    const begin = (key: string) => {
      if (this.fieldEditOpen && this.fieldEditKey === key) return;
      if (this.fieldEditOpen) this.commitFieldEdit();
      this.beginEdit();
      this.fieldEditOpen = true;
      this.fieldEditKey = key;
    };
    props.addEventListener('input', (ev) => {
      const input = ev.target as HTMLInputElement | HTMLSelectElement;
      const prop = input.dataset.prop;
      if (!prop || prop.startsWith('readonly')) return;
      if (this.pendingDraft) {
        this.blockDraftPending();
        this.refreshAll();
        return;
      }
      begin(prop);
      const needs3d = this.applyProp(prop, input.value);
      this.stats = docStats(this.doc);
      this.updateBottom();
      this.renderValidation(validateDoc(this.doc, this.stats));
      this.view2d.requestRender();
      if (this.mode === '3d') {
        if (needs3d === 'rebuild') this.view3d.rebuild();
        else if (needs3d === 'object') {
          const id = this.selected?.startsWith('obj:') ? this.selected.slice(4) : null;
          if (id) this.view3d.rebuildObject(id);
        }
      }
    });
    props.addEventListener('change', (ev) => {
      const input = ev.target as HTMLInputElement | HTMLSelectElement;
      if (input.dataset.prop?.startsWith('readonly')) return;
      this.commitFieldEdit();
    });
    props.addEventListener('focusout', (ev) => {
      const input = ev.target as HTMLElement;
      if (input.dataset?.prop && !input.dataset.prop.startsWith('readonly')) {
        this.commitFieldEdit();
      }
    });
  }

  private commitFieldEdit(): void {
    if (!this.fieldEditOpen) return;
    if (this.pendingDraft) {
      this.fieldEditOpen = false;
      this.fieldEditKey = '';
      this.refreshAll();
      return;
    }
    this.fieldEditOpen = false;
    this.fieldEditKey = '';
    if (this.history.commit(this.doc, this.selected)) this.setStatus('Edited.');
    this.refreshAll();
  }

  private applyProp(prop: string, raw: string): 'none' | 'rebuild' | 'object' {
    const num = Number(raw);
    const doc = this.doc;
    const key = this.selected;
    if (prop === 'width') {
      const next = Math.max(8, Math.min(40, Number.isFinite(num) ? num : doc.width));
      const delta = next - doc.width;
      if (delta !== 0) {
        // Keep the pit lane the same distance from the track edge when the width changes.
        doc.pit.outer = Math.max(next / 2 + 4, doc.pit.outer + delta / 2);
        if (doc.pit.inner !== undefined) {
          doc.pit.inner = Math.max(next / 2 + 1.5, doc.pit.inner + delta / 2);
        }
      }
      doc.width = next;
      return 'rebuild';
    }
    if (prop.startsWith('env-')) {
      const env = (doc.environment ??= {});
      if (prop === 'env-barrier') {
        if (raw === 'armco' || raw === 'concrete' || raw === 'tecpro' || raw === 'street') {
          env.barrierStyle = raw;
        }
      }
      if (prop === 'env-runoff' && Number.isFinite(num)) {
        env.runoffWidth = Math.max(2, Math.min(22, num));
      }
      if (prop === 'env-elevation' && Number.isFinite(num)) {
        env.elevationScale = Math.max(0.35, Math.min(2.5, num));
      }
      return 'none';
    }
    if (key?.startsWith('node:')) {
      const n = doc.nodes[Number(key.slice(5))];
      if (!n) return 'none';
      if (prop === 'node-x' && Number.isFinite(num)) n.x = num;
      if (prop === 'node-z' && Number.isFinite(num)) n.z = num;
      return 'rebuild';
    }
    if (key === 'pit-entry' || key === 'pit-exit' || key === 'pit-outer' || key === 'pit-inner') {
      if (prop === 'pit-entry' && Number.isFinite(num)) doc.pit.entry = wrapDist(num, this.stats.length);
      if (prop === 'pit-exit' && Number.isFinite(num)) doc.pit.exit = wrapDist(num, this.stats.length);
      if (prop === 'pit-outer' && Number.isFinite(num)) doc.pit.outer = Math.max(4, num);
      if (prop === 'pit-inner') {
        if (Number.isFinite(num) && num > 0) doc.pit.inner = num;
        else delete doc.pit.inner;
      }
      return 'rebuild';
    }
    if (key?.startsWith('kerb:')) {
      const sec = doc.kerbs.find((k) => k.id === key.slice(5));
      if (!sec) return 'none';
      if (prop === 'kerb-sides') sec.sides = raw as KerbSide;
      if (prop === 'kerb-style') sec.style = raw as KerbStyle;
      if (prop === 'kerb-width' && Number.isFinite(num)) sec.width = Math.max(0.4, Math.min(4, num));
      return 'rebuild';
    }
    if (key?.startsWith('obj:')) {
      const obj = doc.objects.find((o) => o.id === key.slice(4));
      if (!obj) return 'none';
      if (obj.span) {
        if (prop === 'span-from' && Number.isFinite(num)) {
          const oldLen = spanLength(obj);
          obj.span.from = wrapDist(num, this.stats.length);
          obj.span.to = wrapDist(obj.span.from + oldLen, this.stats.length);
        }
        if (prop === 'span-to' && Number.isFinite(num)) obj.span.to = wrapDist(num, this.stats.length);
        if (prop === 'span-length' && Number.isFinite(num) && num >= 2) {
          obj.span.to = wrapDist(obj.span.from + num, this.stats.length);
        }
        if (prop === 'span-lateral' && Number.isFinite(num)) obj.span.lateral = num;
        if (prop === 'obj-width' && Number.isFinite(num)) obj.width = Math.max(4, num);
        if (prop === 'obj-height' && Number.isFinite(num)) obj.height = Math.max(1, num);
        return 'object';
      }
      if (prop === 'obj-x' && Number.isFinite(num)) obj.x = num;
      if (prop === 'obj-z' && Number.isFinite(num)) obj.z = num;
      if (prop === 'obj-y' && Number.isFinite(num)) obj.y = num;
      if (prop === 'obj-rot' && Number.isFinite(num)) obj.rotY = (num * Math.PI) / 180;
      if (prop === 'obj-width' && Number.isFinite(num)) obj.width = Math.max(0.5, num);
      if (prop === 'obj-length' && Number.isFinite(num)) obj.length = Math.max(0.5, num);
      if (prop === 'obj-height' && Number.isFinite(num)) obj.height = Math.max(0.5, num);
      if (prop === 'obj-sx' && Number.isFinite(num)) obj.sx = Math.max(0.05, num);
      if (prop === 'obj-sy' && Number.isFinite(num)) obj.sy = Math.max(0.05, num);
      if (prop === 'obj-sz' && Number.isFinite(num)) obj.sz = Math.max(0.05, num);
      return 'object';
    }
    return 'none';
  }

  // ----------------------------------------------------------------- modes
  setMode(mode: EditorMode): void {
    if (this.mode === mode) return;
    this.mode = mode;
    this.el.classList.toggle('mode-3d', mode === '3d');
    this.el.querySelectorAll<HTMLElement>('[data-view]').forEach((b) =>
      b.classList.toggle('active', b.dataset.view === mode),
    );
    const wrap2d = this.el.querySelector<HTMLElement>('#ed-2d-wrap')!;
    const wrap3d = this.el.querySelector<HTMLElement>('#ed-3d-view')!;
    if (mode === '3d') {
      wrap2d.classList.add('hidden');
      wrap3d.classList.remove('hidden');
      this.setStatus('3D workspace: orbit with left-drag, pan with right-drag, zoom with wheel. Click objects to select.');
      this.view3d.setActive(true);
      this.view3d.rebuild();
      this.view3d.setSelected(this.selected);
      this.view3d.updateGhost();
    } else {
      wrap3d.classList.add('hidden');
      wrap2d.classList.remove('hidden');
      this.view3d.setActive(false);
      this.placement = null;
      this.syncPlacementUi();
      this.setStatus('2D drawing workspace.');
      this.view2d.resize();
      this.view2d.requestRender();
    }
  }

  setTool(tool: Tool2D): void {
    this.placement = null;
    this.syncPlacementUi();
    this.tool = tool;
    this.view2d.setTool(tool);
    this.syncToolButtons();
  }

  private onKey(e: KeyboardEvent): void {
    if (this.disposed) return;
    const t = e.target as HTMLElement | null;
    const typing = !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT');
    if (typing) return;
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.code === 'KeyZ') {
      e.preventDefault();
      if (e.shiftKey) this.redo();
      else this.undo();
      return;
    }
    if (mod && e.code === 'KeyY') {
      e.preventDefault();
      this.redo();
      return;
    }
    if (e.code === 'Escape') {
      if (this.placement) this.setPlacement(null);
      else if (this.tool !== 'select') this.setTool('select');
      else this.select(null);
      return;
    }
    if (e.code === 'Delete' || e.code === 'Backspace') {
      e.preventDefault();
      this.deleteSelected();
      return;
    }
    if (e.code === 'KeyG') {
      this.handleAction('snap');
      return;
    }
    const toolKeys: Record<string, Tool2D> = {
      KeyV: 'select',
      KeyF: 'freehand',
      KeyP: 'pen',
      KeyI: 'insert',
      KeyK: 'kerb',
      KeyS: 'start',
      KeyT: 'pit',
    };
    if (toolKeys[e.code] && !mod) {
      if (this.mode !== '2d') this.setMode('2d');
      this.setTool(toolKeys[e.code]);
      return;
    }
    if (this.mode === '3d') {
      if (e.code === 'KeyW') {
        this.transformMode = 'translate';
        this.view3d.setTransformMode('translate');
        this.syncTransformButtons();
      }
      if (e.code === 'KeyE') {
        this.transformMode = 'rotate';
        this.view3d.setTransformMode('rotate');
        this.syncTransformButtons();
      }
      if (e.code === 'KeyR') {
        this.transformMode = 'scale';
        this.view3d.setTransformMode('scale');
        this.syncTransformButtons();
      }
    }
  }

  /** Public snapshot for automated tests and debugging. */
  debugState() {
    return {
      mode: this.mode,
      tool: this.tool,
      placement: this.placement,
      selected: this.selected,
      snapEnabled: this.snapEnabled,
      snapSize: this.snapSize,
      doc: cloneDoc(this.doc),
      stats: {
        length: this.stats.length,
        nodes: this.stats.nodes,
        corners: this.stats.corners,
        smoothBreak: this.stats.smoothBreak,
        minRadius: this.stats.minRadius,
      },
      validation: validateDoc(this.doc, this.stats),
      trackDef: docToTrackDef(this.doc),
    };
  }

  /** 2D page coordinates of a world position. */
  screen2d(x: number, z: number): { x: number; y: number } {
    return this.view2d.worldToPage(x, z);
  }

  /** 2D page coordinates of a point at a fraction of the lap. */
  trackPoint2D(fraction: number): { x: number; y: number } | null {
    const s = sampleAtDistance(this.stats.samples, wrapDist(fraction, 1) * this.stats.length);
    if (!s) return null;
    return this.screen2d(s.x, s.z);
  }

  /** 2D page coordinates of a control point handle. */
  handle2D(index: number, which: 'in' | 'out'): { x: number; y: number } | null {
    const node = this.doc.nodes[index];
    if (!node) return null;
    const h = nodeHandles(this.doc.nodes, index);
    const off = which === 'in' ? h.hIn : h.hOut;
    return this.screen2d(node.x + off.x, node.z + off.z);
  }

  /** 3D page coordinates of a span endpoint handle. */
  spanHandleScreen(objId: string, which: 'from' | 'to'): { x: number; y: number } | null {
    return this.view3d.spanHandleScreen(objId, which);
  }

  /** Used by tests to grab 3D screen coordinates of an object. */
  view3dDebug() {
    return {
      focus: this.view3d.camera.position.toArray(),
      target: this.view3d.orbit.target.toArray(),
      project: (x: number, y: number, z: number) => this.view3d.projectToScreen(x, y, z),
      objectScreenPos: (id: string) => this.view3d.objectScreenPos(id),
      axisPositions: (id: string) => this.view3d.objectAxisScreenPositions(id),
    };
  }
}
