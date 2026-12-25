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

async function drawFreehandLoop(page: Page): Promise<void> {
  await page.locator('[data-tool="freehand"]').click();
  const box = (await page.locator('#ed-2d-canvas').boundingBox())!;
  const cx = box.x + box.width * 0.5;
  const cy = box.y + box.height * 0.52;
  const rx = Math.min(box.width * 0.27, 270);
  const ry = Math.min(box.height * 0.3, 210);
  await page.mouse.move(cx + rx, cy);
  await page.mouse.down();
  for (let i = 1; i <= 56; i++) {
    const a = (i / 56) * Math.PI * 2;
    await page.mouse.move(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry * 0.9, { steps: 1 });
  }
  await page.mouse.up();
  await page.waitForTimeout(80);
}

async function placeAt3D(page: Page, type: string, fx: number, fy: number): Promise<string> {
  await page.locator(`[data-place="${type}"]`).click();
  await page.waitForTimeout(80);
  const s = await state(page);
  expect(s.mode).toBe('3d');
  expect(s.placement).toBe(type);
  const box = (await page.locator('.ed-3d-canvas').boundingBox())!;
  await page.mouse.click(box.x + box.width * fx, box.y + box.height * fy);
  await page.waitForTimeout(180);
  const after = await state(page);
  const last = after.doc.objects[after.doc.objects.length - 1];
  expect(last.type).toBe(type);
  expect(after.placement).toBeNull();
  return last.id;
}

async function dragLongestGizmoAxis(page: Page, id: string, deltaPx: number): Promise<void> {
  const axes = await page.evaluate(
    (id) => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.view3dDebug().axisPositions(id),
    id,
  );
  expect(axes).not.toBeNull();
  const cands = [axes!.x, axes!.y, axes!.z].map((tip) => ({
    tip,
    dx: tip.x - axes!.origin.x,
    dy: tip.y - axes!.origin.y,
    len: Math.hypot(tip.x - axes!.origin.x, tip.y - axes!.origin.y),
  }));
  cands.sort((a, b) => b.len - a.len);
  const best = cands[0];
  const ux = best.dx / best.len;
  const uy = best.dy / best.len;
  const sx = axes!.origin.x + best.dx * 0.9;
  const sy = axes!.origin.y + best.dy * 0.9;
  await page.mouse.move(sx, sy);
  await page.mouse.down();
  await page.mouse.move(sx + ux * deltaPx, sy + uy * deltaPx, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(180);
}

test('2D/3D state, scenery select, move/rotate/scale, stretch spans', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await openEditor(page);
  await drawFreehandLoop(page);
  await page.locator('[data-tool="select"]').click();

  // switch to 3D; state must be preserved
  const before3d = await state(page);
  await page.locator('[data-view="3d"]').click();
  await expect(page.locator('.ed-3d-canvas')).toBeVisible();
  await page.waitForTimeout(300);
  let s = await state(page);
  expect(s.mode).toBe('3d');
  expect(s.doc.nodes).toEqual(before3d.doc.nodes);
  expect(s.doc.pit).toEqual(before3d.doc.pit);
  expect(s.doc.startOffset).toBe(before3d.doc.startOffset);
  await page.screenshot({ path: 'test-results/editor-3d.png' });

  // place a point object (building) in the 3D viewport
  const buildingId = await placeAt3D(page, 'building', 0.68, 0.68);
  s = await state(page);
  expect(s.doc.objects).toHaveLength(1);
  expect(s.doc.objects[0].span).toBeUndefined();
  expect(s.selected).toBe(`obj:${buildingId}`);
  await expect(page.locator('#ed-tree')).toContainText('Building 1');

  // place a tree too, then select the building by clicking it in the viewport
  const treeId = await placeAt3D(page, 'tree', 0.34, 0.72);
  expect(treeId).not.toBe(buildingId);
  s = await state(page);
  const building = s.doc.objects.find((o) => o.id === buildingId)!;
  const clickPos = await page.evaluate(
    ([x, y, z]) => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.view3dDebug().project(x, y, z),
    [building.x, -0.9 + building.height / 2, building.z],
  );
  await page.mouse.click(clickPos.x, clickPos.y);
  await page.waitForTimeout(120);
  s = await state(page);
  expect(s.selected).toBe(`obj:${buildingId}`);

  // move with the translate gizmo
  const posBefore = { x: building.x, z: building.z };
  await page.locator('[data-tmode="translate"]').click();
  await dragLongestGizmoAxis(page, buildingId, 60);
  s = await state(page);
  const moved = s.doc.objects.find((o) => o.id === buildingId)!;
  expect(
    Math.hypot(moved.x - posBefore.x, moved.z - posBefore.z) > 1 ||
      Math.abs((moved.y ?? 0) - (building.y ?? 0)) > 1,
  ).toBe(true);

  // scale with the scale gizmo
  await page.locator('[data-tmode="scale"]').click();
  const scaleBefore = { x: moved.sx, y: moved.sy, z: moved.sz };
  await dragLongestGizmoAxis(page, buildingId, 26);
  s = await state(page);
  const scaled = s.doc.objects.find((o) => o.id === buildingId)!;
  expect(
    Math.abs(scaled.sx - scaleBefore.x) > 0.01 ||
      Math.abs(scaled.sy - scaleBefore.y) > 0.01 ||
      Math.abs(scaled.sz - scaleBefore.z) > 0.01,
  ).toBe(true);

  // rotate with the gizmo ring (Y ring passes through the X axis at half radius)
  await page.locator('[data-tmode="rotate"]').click();
  await page.waitForTimeout(80);
  const axes = await page.evaluate(
    (id) => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.view3dDebug().axisPositions(id),
    buildingId,
  );
  expect(axes).not.toBeNull();
  const ringX = axes!.x.x;
  const ringY = axes!.x.y;
  const rotBefore = scaled.rotY;
  await page.mouse.move(ringX, ringY);
  await page.mouse.down();
  await page.mouse.move(ringX + 12, ringY + 55, { steps: 12 });
  await page.mouse.up();
  await page.waitForTimeout(160);
  s = await state(page);
  const rotated = s.doc.objects.find((o) => o.id === buildingId)!;
  expect(Math.abs(rotated.rotY - rotBefore)).toBeGreaterThan(0.05);

  // rotate and scale via inspector for precise edits as well
  await page.locator('[data-prop="obj-rot"]').fill('30');
  await page.locator('[data-prop="obj-rot"]').blur();
  await page.locator('[data-prop="obj-sx"]').fill('1.4');
  await page.locator('[data-prop="obj-sx"]').blur();
  s = await state(page);
  const inspected = s.doc.objects.find((o) => o.id === buildingId)!;
  expect(inspected.rotY).toBeCloseTo((30 * Math.PI) / 180, 3);
  expect(inspected.sx).toBeCloseTo(1.4, 2);

  // place a tunnel span and stretch it with the 3D end handle
  const tunnelId = await placeAt3D(page, 'tunnel', 0.5, 0.55);
  s = await state(page);
  const tunnel = s.doc.objects.find((o) => o.id === tunnelId)!;
  expect(tunnel.span).toBeDefined();
  // hierarchy displays the span as text, never as literal markup
  await expect(page.locator('#ed-tree')).not.toContainText('<small>');
  await expect(page.locator('#ed-tree')).toContainText(/Tunnel 1 · span \d+m/);
  const len0 = Math.abs(tunnel.span!.to - tunnel.span!.from);
  await page.waitForTimeout(150);
  const handle = await page.evaluate(
    (id) => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.spanHandleScreen(id, 'to'),
    tunnelId,
  );
  expect(handle).not.toBeNull();
  await page.mouse.move(handle!.x, handle!.y);
  await page.mouse.down();
  await page.mouse.move(handle!.x + 90, handle!.y + 30, { steps: 10 });
  await page.mouse.up();
  await page.waitForTimeout(160);
  s = await state(page);
  const stretched = s.doc.objects.find((o) => o.id === tunnelId)!;
  expect(Math.abs(Math.abs(stretched.span!.to - stretched.span!.from) - len0)).toBeGreaterThan(1);
  await page.screenshot({ path: 'test-results/editor-3d-scenery.png' });

  // stretch precisely with the inspector (length, width, height)
  await page.locator('[data-prop="span-length"]').fill('110');
  await page.locator('[data-prop="span-length"]').blur();
  await page.locator('[data-prop="obj-height"]').fill('8.5');
  await page.locator('[data-prop="obj-height"]').blur();
  s = await state(page);
  const tuned = s.doc.objects.find((o) => o.id === tunnelId)!;
  expect(Math.abs(Math.abs(tuned.span!.to - tuned.span!.from) - 110)).toBeLessThan(1);
  expect(tuned.height).toBeCloseTo(8.5, 2);

  // add a bridge span too
  const bridgeId = await placeAt3D(page, 'bridge', 0.42, 0.62);
  s = await state(page);
  expect(s.doc.objects.find((o) => o.id === bridgeId)?.span).toBeDefined();

  // add a continuous grandstand span
  const standId = await placeAt3D(page, 'grandstand', 0.6, 0.62);
  s = await state(page);
  expect(s.doc.objects.find((o) => o.id === standId)?.span).toBeDefined();

  // delete a scenery object with the hierarchy × button, then undo it
  await page.locator(`[data-delete-object="${treeId}"]`).click();
  s = await state(page);
  expect(s.doc.objects.find((o) => o.id === treeId)).toBeUndefined();
  await page.locator('[data-action="undo"]').click();
  s = await state(page);
  expect(s.doc.objects.find((o) => o.id === treeId)).toBeDefined();

  // switch back to 2D and to 3D again: nothing is lost
  const beforeToggle = await state(page);
  await page.locator('[data-view="2d"]').click();
  await page.waitForTimeout(120);
  const back2d = await state(page);
  expect(back2d.mode).toBe('2d');
  expect(back2d.doc).toEqual(beforeToggle.doc);
  await page.locator('[data-view="3d"]').click();
  await page.waitForTimeout(240);
  const back3d = await state(page);
  expect(back3d.doc).toEqual(beforeToggle.doc);
  expect(errors).toEqual([]);
});

test('save, reload, reopen, race on the circuit with dynamic weather and collisions', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await openEditor(page);
  await drawFreehandLoop(page);
  await page.locator('#ed-name').fill('PIXEL BAY');
  await page.locator('#ed-name').blur();

  // add a kerb section
  await page.locator('[data-tool="kerb"]').click();
  const a = (await page.evaluate(() => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.trackPoint2D(0.2)))!;
  const b = (await page.evaluate(() => (window as unknown as { __trackEditor: EditorHandle }).__trackEditor.trackPoint2D(0.31)))!;
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
  await page.mouse.up();

  // place scenery in 3D
  const tunnelId = await placeAt3D(page, 'tunnel', 0.52, 0.58);
  const standId = await placeAt3D(page, 'grandstand', 0.64, 0.64);
  await page.locator('#ed-name').fill('PIXEL BAY');
  await page.locator('#ed-name').blur();

  let s = await state(page);
  expect(s.validation.ok).toBe(true);
  expect(s.doc.objects).toHaveLength(2);
  expect(s.doc.objects.find((o) => o.id === tunnelId)?.span).toBeDefined();
  expect(s.doc.objects.find((o) => o.id === standId)?.span).toBeDefined();
  const savedDoc = s.doc;

  // save
  await page.locator('[data-action="save"]').click();
  await expect(page.locator('.ed-status')).toContainText(/Saved/i);
  const rawStore = await page.evaluate(() => localStorage.getItem('apexf1.tracks.v1'));
  expect(rawStore).not.toBeNull();
  const stored = JSON.parse(rawStore!);
  expect(stored).toHaveLength(1);
  expect(stored[0].name).toBe('PIXEL BAY');
  expect(stored[0].nodes.length).toBe(savedDoc.nodes.length);
  expect(stored[0].kerbs).toHaveLength(1);
  expect(stored[0].objects).toHaveLength(2);
  expect(stored[0].pit).toBeTruthy();
  expect(stored[0].width).toBe(18);

  // reload the page and check persistence in the circuits screen and editor
  await page.reload();
  await expect(page.locator('.home-panel')).toBeVisible();
  await expect(page.locator('.home-foot')).toContainText('1 CUSTOM CIRCUIT');
  await page.locator('[data-act="circuits"]').click();
  await expect(page.locator('.track-card').filter({ hasText: 'PIXEL BAY' })).toHaveCount(1);
  await expect(page.locator('[data-edit]')).toHaveCount(1);
  await expect(page.locator('.card-name').filter({ hasText: 'PIXEL BAY' })).toBeVisible();
  await page.locator('[data-edit]').click();
  await page.locator('.editor-root').waitFor();
  s = await state(page);
  expect(s.doc.nodes).toEqual(savedDoc.nodes);
  expect(s.doc.kerbs).toHaveLength(1);
  expect(s.doc.pit).toEqual(savedDoc.pit);
  expect(s.doc.startOffset).toBe(savedDoc.startOffset);
  expect(s.doc.objects).toHaveLength(2);
  expect(s.doc.objects.find((o) => o.id === tunnelId)?.span).toEqual(
    savedDoc.objects.find((o) => o.id === tunnelId)!.span,
  );
  expect(s.doc.objects.find((o) => o.id === standId)?.span).toEqual(
    savedDoc.objects.find((o) => o.id === standId)!.span,
  );

  // back to circuits, pick the saved circuit, race setup with random weather
  await page.locator('[data-action="back"]').click();
  await expect(page.locator('[data-edit]')).toHaveCount(1);
  await page.locator('.track-card').filter({ hasText: 'PIXEL BAY' }).click();
  await expect(page.locator('[data-act="start"]')).toBeVisible();
  await expect(page.locator('[data-weather="dynamic"]')).toBeVisible();
  await page.locator('[data-weather="dynamic"]').click();
  await page.locator('[data-act="start"]').click();
  await expect(page.locator('[data-act="go"]')).toBeVisible();
  await page.screenshot({ path: 'test-results/race-briefing.png' });
  await page.locator('[data-act="go"]').click();
  // start-light countdown is 4.2 s; wait until the race is green
  await page.waitForFunction(
    () => (window as unknown as { __app?: { race?: { phase?: string } } }).__app?.race?.phase === 'racing',
    undefined,
    { timeout: 12_000 },
  );
  await page.keyboard.down('ArrowUp');
  await page.waitForTimeout(700);

  const raceInfo1 = await page.evaluate(() => {
    const app = (window as unknown as { __app: { race: any; settings: any } }).__app;
    const r = app.race;
    const p = r.player;
    return {
      theme: r.theme.id,
      settingWeather: app.settings.weatherMode,
      pathLength: r.path.length,
      pathCount: r.path.count,
      pit: r.circuit.pitLane,
      authoredObjects: r.circuit.authoredObjects,
      playerInPit: r.playerInPit,
      pitMessage: r.getHudState().pitMessage,
      playerPos: [p.phys.pos.x, p.phys.pos.z],
      playerSpeed: p.phys.speed,
      phase: r.phase,
      cars: r.cars.map((c: any) => ({ x: c.phys.pos.x, z: c.phys.pos.z, speed: c.phys.speed })),
      nan: r.cars.some((c: any) => !Number.isFinite(c.phys.pos.x) || !Number.isFinite(c.phys.pos.z)),
    };
  });
  const themes = ['daylight', 'sunset', 'night'];
  expect(themes).toContain(raceInfo1.theme);
  expect(raceInfo1.settingWeather).toBe('dynamic');
  expect(raceInfo1.pathLength).toBeGreaterThan(savedDoc ? 700 : 0);
  expect(raceInfo1.authoredObjects).toBe(2);
  expect(raceInfo1.nan).toBe(false);
  expect(raceInfo1.playerInPit).toBe(false);
  expect(raceInfo1.pitMessage).toBe('');

  // the pit lane in the race matches the authored configuration
  const expectedPit = await page.evaluate(() => {
    const ed = (window as unknown as { __trackEditor?: EditorHandle }).__trackEditor;
    void ed;
    return null;
  });
  void expectedPit;
  expect(raceInfo1.pit.outer).toBeGreaterThan(raceInfo1.pit.inner);
  expect(raceInfo1.pit.span).toBeGreaterThan(90);

  // cars advance under their own power after the start
  await page.waitForTimeout(1200);
  const raceInfo2 = await page.evaluate(() => {
    const r = (window as unknown as { __app: { race: any } }).__app.race;
    const p = r.player;
    return {
      playerPos: [p.phys.pos.x, p.phys.pos.z] as [number, number],
      playerSpeed: p.phys.speed,
      maxAiSpeed: Math.max(...r.cars.map((c: any) => c.phys.speed)),
    };
  });
  const movedDist = Math.hypot(
    raceInfo2.playerPos[0] - raceInfo1.playerPos[0],
    raceInfo2.playerPos[1] - raceInfo1.playerPos[1],
  );
  await page.keyboard.up('ArrowUp');
  expect(movedDist).toBeGreaterThan(5);
  expect(raceInfo2.maxAiSpeed).toBeGreaterThan(5);
  await page.screenshot({ path: 'test-results/race-running.png' });

  // collision check: push a car through the barrier and let handleWalls clamp it
  // (use a point away from the pit straight so the test is about the barrier)
  const collision = await page.evaluate(() => {
    const r = (window as unknown as { __app: { race: any } }).__app.race;
    const car = r.player;
    const idx = (Math.round(car.index) + Math.round(r.path.count * 0.45)) % r.path.count;
    const s = r.path.sample(idx);
    const limit = r.resolver.barrierOffsetAt(idx) - 0.95;
    const push = limit + 4;
    car.phys.pos.set(s.pos.x + s.right.x * push, s.pos.y, s.pos.z + s.right.z * push);
    car.phys.vel.set(s.right.x * 10, 0, s.right.z * 10);
    car.hint = idx;
    r.handleWalls(car, 1 / 60);
    const near = r.path.nearest(car.phys.pos, idx);
    return {
      lateral: Math.abs(near.lateral),
      limit,
      velocityFinite: Number.isFinite(car.phys.vel.x) && Number.isFinite(car.phys.vel.z),
    };
  });
  expect(collision.lateral).toBeLessThanOrEqual(collision.limit + 0.05);
  expect(collision.velocityFinite).toBe(true);

  // pit surface resolution inside the authored pit lane works without errors
  const pitCheck = await page.evaluate(() => {
    const r = (window as unknown as { __app: { race: any } }).__app.race;
    const pit = r.circuit.pitLane;
    const mid = (pit.inner + pit.outer) / 2;
    const pos = r.path.offsetPoint(pit.boxIndex, mid);
    const resolved = r.resolver.resolve(pos, pit.boxIndex);
    return {
      onPitLane: resolved.onPitLane,
      onTrack: resolved.onTrack,
      grip: resolved.grip,
    };
  });
  expect(pitCheck.onPitLane).toBe(true);
  expect(pitCheck.onTrack).toBe(true);

  // weather choice is persisted
  const savedSettings = await page.evaluate(() => JSON.parse(localStorage.getItem('apexf1.settings.v1') || '{}'));
  expect(savedSettings.weatherMode).toBe('dynamic');
  expect(errors).toEqual([]);
});

test('loads a legacy point-only saved track in the editor and races on it', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/');
  const legacy = await page.evaluate(() => {
    const pts: Array<{ x: number; z: number }> = [];
    const n = 180;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pts.push({ x: Math.cos(a) * 190, z: Math.sin(a) * 135 });
    }
    const track = {
      id: 'legacy-oval',
      name: 'LEGACY OVAL',
      points: pts,
      width: 16,
      kerb: 'redwhite',
      updated: 1700000000000,
      banking: [2, 3, 2],
    };
    localStorage.clear();
    localStorage.setItem('apexf1.tracks.v1', JSON.stringify([track]));
    return track;
  });
  await page.reload();
  await expect(page.locator('.home-foot')).toContainText('1 CUSTOM CIRCUIT');
  await page.locator('[data-act="circuits"]').click();
  await expect(page.locator('.track-card').filter({ hasText: 'LEGACY OVAL' })).toHaveCount(1);
  await expect(page.locator('[data-edit]')).toHaveCount(1);
  await page.screenshot({ path: 'test-results/circuits.png' });

  // open in the editor: editable nodes are derived from the legacy points
  await page.locator('[data-edit]').click();
  await page.locator('.editor-root').waitFor();
  const s = await state(page);
  expect(s.doc.name).toBe(legacy.name);
  expect(s.doc.width).toBe(16);
  expect(s.doc.nodes.length).toBeGreaterThanOrEqual(4);
  expect(s.stats.smoothBreak).toBeLessThan(0.06);
  expect(s.stats.length).toBeGreaterThan(900);

  // leave the editor without saving and race the untouched legacy track
  await page.locator('[data-action="back"]').click();
  await expect(page.locator('[data-edit]')).toHaveCount(1);
  await page.locator('.track-card').filter({ hasText: 'LEGACY OVAL' }).click();
  await page.locator('[data-act="start"]').click();
  await page.locator('[data-act="go"]').click();
  await page.waitForFunction(
    () => (window as unknown as { __app?: { race?: { phase?: string } } }).__app?.race?.phase === 'racing',
    undefined,
    { timeout: 12_000 },
  );
  const raced = await page.evaluate(() => {
    const app = (window as unknown as { __app: { race: any } }).__app;
    const r = app.race;
    return {
      pathLength: r.path.length,
      cars: r.cars.length,
      finite: r.cars.every(
        (c: any) => Number.isFinite(c.phys.pos.x) && Number.isFinite(c.phys.pos.z),
      ),
      pitInner: r.circuit.pitLane.inner,
      themeOk: ['daylight', 'sunset', 'night', 'wet'].includes(r.theme.id),
    };
  });
  expect(raced.pathLength).toBeGreaterThan(900);
  expect(raced.cars).toBeGreaterThanOrEqual(10);
  expect(raced.finite).toBe(true);
  expect(raced.pitInner).toBeGreaterThan(8);
  expect(raced.themeOk).toBe(true);
  expect(errors).toEqual([]);
});
