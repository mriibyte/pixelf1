import { test, expect, type Page } from '@playwright/test';

type EditorHandle = {
  debugState: () => {
    mode: '2d' | '3d';
    tool: string;
    placement: string | null;
    selected: string | null;
    snapEnabled: boolean;
    snapSize: number;
    doc: {
      id: string;
      name: string;
      nodes: Array<{ x: number; z: number; hIn?: { x: number; z: number }; hOut?: { x: number; z: number }; broken?: boolean }>;
      width: number;
      startOffset: number;
      pit: { entry: number; exit: number; outer: number; inner?: number };
      kerbs: Array<{ id: string; from: number; to: number; sides: string; style: string; width: number }>;
      objects: Array<{
        id: string;
        type: string;
        x: number;
        z: number;
        y?: number;
        rotY: number;
        sx: number;
        sy: number;
        sz: number;
        width: number;
        length: number;
        height: number;
        span?: { from: number; to: number; lateral: number };
      }>;
    };
    stats: { length: number; nodes: number; corners: number; smoothBreak: number; minRadius: number };
    validation: { ok: boolean; errors: string[]; warnings: string[] };
  };
  screen2d: (x: number, z: number) => { x: number; y: number };
  trackPoint2D: (fraction: number) => { x: number; y: number } | null;
  handle2D: (index: number, which: 'in' | 'out') => { x: number; y: number } | null;
  spanHandleScreen: (id: string, which: 'from' | 'to') => { x: number; y: number } | null;
  view3dDebug: () => {
    project: (x: number, y: number, z: number) => { x: number; y: number };
    objectScreenPos: (id: string) => { x: number; y: number } | null;
    axisPositions: (id: string) => {
      origin: { x: number; y: number };
      x: { x: number; y: number };
      y: { x: number; y: number };
      z: { x: number; y: number };
    } | null;
  };
};

async function openEditor(page: Page): Promise<void> {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator('[data-act="draw"]').click();
  await page.locator('.editor-root').waitFor();
}

async function state(page: Page) {
  return page.evaluate(() => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.debugState());
}

async function drawFreehandLoop(page: Page, cxFrac = 0.5, cyFrac = 0.52, rxFrac = 0.27, ryFrac = 0.3): Promise<void> {
  await page.locator('[data-tool="freehand"]').click();
  const box = (await page.locator('#ed-2d-canvas').boundingBox())!;
  const cx = box.x + box.width * cxFrac;
  const cy = box.y + box.height * cyFrac;
  const rx = Math.min(box.width * rxFrac, 270);
  const ry = Math.min(box.height * ryFrac, 210);
  await page.mouse.move(cx + rx, cy);
  await page.mouse.down();
  for (let i = 1; i <= 56; i++) {
    const a = (i / 56) * Math.PI * 2;
    await page.mouse.move(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry * 0.9, { steps: 1 });
  }
  await page.mouse.up();
  await page.waitForTimeout(80);
}

test('draw a closed circuit, edit points and handles, undo/redo, stay smooth', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await openEditor(page);
  await expect(page.locator('#ed-2d-canvas')).toBeVisible();
  await drawFreehandLoop(page);
  await page.screenshot({ path: 'test-results/editor-2d.png' });

  let s = await state(page);
  expect(s.doc.nodes.length).toBeGreaterThanOrEqual(4);
  expect(s.stats.length).toBeGreaterThan(700);
  expect(s.stats.smoothBreak).toBeLessThan(0.06);
  expect(s.validation.ok).toBe(true);
  const nodesAfterDraw = s.doc.nodes.length;

  // select tool and drag a control point
  await page.locator('[data-tool="select"]').click();
  const target = s.doc.nodes[0];
  const p = await page.evaluate(
    ([x, z]) => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.screen2d(x, z),
    [target.x, target.z],
  );
  await page.mouse.move(p.x, p.y);
  await page.mouse.down();
  await page.mouse.move(p.x + 38, p.y + 22, { steps: 6 });
  await page.mouse.up();
  s = await state(page);
  expect(Math.hypot(s.doc.nodes[0].x - target.x, s.doc.nodes[0].z - target.z)).toBeGreaterThan(5);
  expect(s.stats.smoothBreak).toBeLessThan(0.06);

  // select the edited node and drag its outgoing tangent handle
  const p2 = await page.evaluate(
    ([x, z]) => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.screen2d(x, z),
    [s.doc.nodes[0].x, s.doc.nodes[0].z],
  );
  await page.mouse.click(p2.x, p2.y);
  await expect(page.locator('.ed-prop-title')).toContainText('CONTROL POINT');
  const h = await page.evaluate(() =>
    (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.handle2D(0, 'out'),
  );
  expect(h).not.toBeNull();
  await page.mouse.move(h!.x, h!.y);
  await page.mouse.down();
  await page.mouse.move(h!.x + 26, h!.y - 18, { steps: 5 });
  await page.mouse.up();
  s = await state(page);
  expect(s.doc.nodes[0].hOut).toBeDefined();
  expect(s.stats.smoothBreak).toBeLessThan(0.06);

  // insert a control point on the curve; the curve must stay smooth
  await page.locator('[data-tool="insert"]').click();
  const mid = await page.evaluate(() =>
    (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.trackPoint2D(0.4),
  );
  expect(mid).not.toBeNull();
  const beforeInsert = (await state(page)).doc.nodes.length;
  await page.mouse.click(mid!.x, mid!.y);
  s = await state(page);
  expect(s.doc.nodes.length).toBe(beforeInsert + 1);
  expect(s.stats.smoothBreak).toBeLessThan(0.06);

  // undo and redo via toolbar
  await page.locator('[data-action="undo"]').click();
  expect((await state(page)).doc.nodes.length).toBe(beforeInsert);
  await page.locator('[data-action="redo"]').click();
  expect((await state(page)).doc.nodes.length).toBe(beforeInsert + 1);

  // delete the selected inserted point with the keyboard
  await page.keyboard.press('Delete');
  expect((await state(page)).doc.nodes.length).toBe(beforeInsert);

  // pen tool adds another point
  await page.locator('[data-tool="pen"]').click();
  const box = (await page.locator('#ed-2d-canvas').boundingBox())!;
  await page.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.2);
  expect((await state(page)).doc.nodes.length).toBe(nodesAfterDraw + 1);
  expect((await state(page)).stats.smoothBreak).toBeLessThan(0.06);

  expect(errors).toEqual([]);
});

test('kerbs, start/finish, pit lane placement and validation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await openEditor(page);

  // Kerb tool: drag along the track
  await page.locator('[data-tool="kerb"]').click();
  const a = (await page.evaluate(() => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.trackPoint2D(0.05)))!;
  const b = (await page.evaluate(() => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.trackPoint2D(0.16)))!;
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
  await page.mouse.move(b.x, b.y, { steps: 4 });
  await page.mouse.up();
  let s = await state(page);
  expect(s.doc.kerbs).toHaveLength(1);
  expect(s.selected).toBe(`kerb:${s.doc.kerbs[0].id}`);

  // edit kerb properties
  await page.locator('[data-prop="kerb-sides"]').selectOption('left');
  await page.locator('[data-prop="kerb-style"]').selectOption('yellowblack');
  await page.locator('[data-prop="kerb-width"]').fill('2.5');
  await page.locator('[data-prop="kerb-width"]').blur();
  s = await state(page);
  expect(s.doc.kerbs[0].sides).toBe('left');
  expect(s.doc.kerbs[0].style).toBe('yellowblack');
  expect(s.doc.kerbs[0].width).toBeCloseTo(2.5, 2);

  // Changing the track width keeps the default pit lane valid
  await page.locator('[data-tool="select"]').click();
  const cbox = (await page.locator('#ed-2d-canvas').boundingBox())!;
  await page.mouse.click(cbox.x + 24, cbox.y + 24);
  await page.locator('[data-prop="width"]').fill('22');
  await page.locator('[data-prop="width"]').blur();
  s = await state(page);
  expect(s.doc.width).toBe(22);
  expect(s.validation.ok).toBe(true);

  // Start/finish placement
  await page.locator('[data-tool="start"]').click();
  const sr = (await page.evaluate(() => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.trackPoint2D(0.3)))!;
  await page.mouse.click(sr.x, sr.y);
  s = await state(page);
  expect(s.doc.startOffset).toBeGreaterThan(10);
  expect(s.selected).toBe('start');
  const lap0 = await page.evaluate(() => {
    const ed = (window as unknown as { __trackEditor: EditorHandle & { debugState: () => any; trackDef: any } }).__trackEditor;
    return ed.debugState().trackDef.points[0];
  });
  expect(typeof lap0.x).toBe('number');

  // Pit lane: click entry then exit
  await page.locator('[data-tool="pit"]').click();
  const pe = (await page.evaluate(() => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.trackPoint2D(0.5)))!;
  const px = (await page.evaluate(() => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.trackPoint2D(0.92)))!;
  await page.mouse.click(pe.x, pe.y);
  await page.mouse.click(px.x, px.y);
  s = await state(page);
  expect(s.selected).toBe('pit-exit');
  expect(s.validation.ok).toBe(true);

  // Invalid pit lane: make it too short, validation must block saving
  await page.locator('[data-prop="pit-exit"]').fill(String(s.doc.pit.entry + 15));
  await page.locator('[data-prop="pit-exit"]').blur();
  s = await state(page);
  expect(s.validation.ok).toBe(false);
  expect(s.validation.errors.join(' ')).toMatch(/pit lane is too short/i);
  await page.locator('[data-action="save"]').click();
  const savedWhileInvalid = await page.evaluate(() => localStorage.getItem('apexf1.tracks.v1'));
  expect(savedWhileInvalid).toBeNull();
  await expect(page.locator('.ed-status')).toContainText(/Fix validation errors/i);

  // Fix with default pit layout, save, and verify storage
  await page.locator('[data-action="auto-pit"]').click();
  s = await state(page);
  expect(s.validation.ok).toBe(true);
  await page.locator('[data-action="save"]').click();
  await expect(page.locator('.ed-status')).toContainText(/Saved/i);
  const savedRaw = await page.evaluate(() => localStorage.getItem('apexf1.tracks.v1'));
  expect(savedRaw).not.toBeNull();
  const saved = JSON.parse(savedRaw!);
  expect(saved).toHaveLength(1);
  expect(saved[0].kerbs).toHaveLength(1);
  expect(saved[0].kerbs[0].style).toBe('yellowblack');
  expect(typeof saved[0].startOffset).toBe('number');
  expect(saved[0].pit).toBeTruthy();
  expect(errors).toEqual([]);
});

test('draft offer is separate, restored drafts stay dirty, and undo clears the draft', async ({ page }) => {
  await openEditor(page);
  const name = page.locator('#ed-name');
  await name.fill('DRAFT BAY');
  await name.blur();
  await page.waitForTimeout(350);

  // Close the tab with unsaved changes, then open a NEW track.
  page.once('dialog', (d) => d.accept());
  await page.reload();
  await page.locator('[data-act="draw"]').click();
  await page.locator('.editor-root').waitFor();

  // The new track must start clean, with the old draft offered separately.
  await expect(page.locator('#ed-draft')).toBeVisible();
  let s = await state(page);
  expect(s.doc.name).not.toBe('DRAFT BAY');

  await page.locator('[data-action="restore-draft"]').click();
  s = await state(page);
  expect(s.doc.name).toBe('DRAFT BAY');
  await expect(page.locator('#ed-draft')).toBeHidden();

  // Back must warn because the restored draft differs from the clean new track.
  let warning = '';
  page.once('dialog', async (d) => {
    warning = d.message();
    await d.dismiss();
  });
  await page.locator('[data-action="back"]').click();
  expect(warning).toMatch(/Discard unsaved changes/i);
  await expect(page.locator('.editor-root')).toBeVisible();

  // Undo returns to the saved base and removes the draft from storage.
  await page.locator('[data-action="undo"]').click();
  s = await state(page);
  expect(s.doc.name).not.toBe('DRAFT BAY');
  const drafts = await page.evaluate(() => localStorage.getItem('apexf1.editorDrafts.v2'));
  expect(drafts ?? '').not.toContain('DRAFT BAY');

  // Back no longer warns once the circuit is clean.
  await page.locator('[data-action="back"]').click();
  await expect(page.locator('.editor-root')).toHaveCount(0);
});

test('pending draft blocks edits, undo and save until it is resolved', async ({ page }) => {
  await openEditor(page);
  const name = page.locator('#ed-name');
  await name.fill('DRAFT BAY');
  await name.blur();
  await page.waitForTimeout(350);

  // Keep the unsaved draft, then reopen a NEW track.
  page.once('dialog', (d) => d.accept());
  await page.reload();
  await page.locator('[data-act="draw"]').click();
  await page.locator('.editor-root').waitFor();
  await expect(page.locator('#ed-draft')).toBeVisible();
  const draftBefore = await page.evaluate(() => localStorage.getItem('apexf1.editorDrafts.v2'));
  expect(draftBefore).toContain('DRAFT BAY');

  // Editing controls are locked while the draft offer is unresolved.
  await expect(name).toBeDisabled();
  const box = (await page.locator('#ed-2d-canvas').boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.52);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.62, box.y + box.height * 0.58, { steps: 4 });
  await page.mouse.up();
  await page.keyboard.press('Control+z');

  // Saving must not silently delete the pending draft either.
  await page.locator('[data-action="save"]').click();
  await page.waitForTimeout(350);
  const draftAfter = await page.evaluate(() => localStorage.getItem('apexf1.editorDrafts.v2'));
  expect(draftAfter).toBe(draftBefore);
  expect(await page.evaluate(() => localStorage.getItem('apexf1.tracks.v1'))).toBeNull();
  const s = await state(page);
  expect(s.doc.name).not.toBe('DRAFT BAY');
  await expect(page.locator('#ed-draft')).toBeVisible();
});

test('first save moves a new track draft to the saved track id', async ({ page }) => {
  await openEditor(page);
  const name = page.locator('#ed-name');
  await name.fill('SAVED BAY');
  await name.blur();
  await page.waitForTimeout(350);
  const beforeSave = JSON.parse((await page.evaluate(() => localStorage.getItem('apexf1.editorDrafts.v2')))!);
  expect(beforeSave.new?.doc?.name).toBe('SAVED BAY');

  await page.locator('[data-action="save"]').click();
  await expect(page.locator('.ed-status')).toContainText(/Saved/i);
  const saved = JSON.parse((await page.evaluate(() => localStorage.getItem('apexf1.tracks.v1')))!);
  expect(saved).toHaveLength(1);
  const savedId = saved[0].id as string;
  const afterSaveRaw = await page.evaluate(() => localStorage.getItem('apexf1.editorDrafts.v2'));
  const afterSave = afterSaveRaw ? JSON.parse(afterSaveRaw) : {};
  expect(afterSave.new).toBeUndefined();

  // Later edits on the same editor must draft under the saved track id.
  await name.fill('SAVED BAY TWO');
  await name.blur();
  await page.waitForTimeout(350);
  const later = JSON.parse((await page.evaluate(() => localStorage.getItem('apexf1.editorDrafts.v2')))!);
  expect(later.new).toBeUndefined();
  expect(later[`track:${savedId}`]?.doc?.name).toBe('SAVED BAY TWO');

  // Close the tab with unsaved changes, then reopen NEW TRACK.
  page.once('dialog', (d) => d.accept());
  await page.reload();
  await page.locator('[data-act="draw"]').click();
  await page.locator('.editor-root').waitFor();
  await expect(page.locator('#ed-draft')).toBeHidden();
  let s = await state(page);
  expect(s.doc.name).not.toBe('SAVED BAY TWO');

  // Back to the tracks screen and edit the saved track: its draft must be offered.
  await page.locator('[data-action="back"]').click();
  await page.locator(`[data-edit="${savedId}"]`).click();
  await page.locator('.editor-root').waitFor();
  await expect(page.locator('#ed-draft')).toBeVisible();
  await page.locator('[data-action="restore-draft"]').click();
  s = await state(page);
  expect(s.doc.name).toBe('SAVED BAY TWO');
});
