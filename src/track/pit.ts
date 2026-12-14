/** Pit lane layout exposed by the circuit and shared by surfaces and racing. */
export interface PitLane {
  /** sample index where the pit lane opens */
  entry: number;
  /** number of samples the pit lane runs for, wrapping around the lap */
  span: number;
  /** sample index of the player's bay; the team bays follow it */
  boxIndex: number;
  /** lateral offset of the lane's inner edge, where its wall stands */
  inner: number;
  /** lateral offset of the lane's outer edge, along the garages */
  outer: number;
  /** lateral offset of the through (fast) lane, on the wall side */
  fastLane: number;
  /** lateral offset of the service lane, where the bays sit */
  serviceLane: number;
}

/** Pit lane speed limit in metres per second (60 km/h), as in Apex Drawn. */
export const PIT_LIMIT = 60 / 3.6;

/** Stationary time for a tyre change, in seconds. */
export const PIT_SERVICE_TIME = 2.1;

/** Samples at each end of the lane where the separating wall is open. */
export const PIT_ENTRY_GAP = 34;
export const PIT_EXIT_GAP = 14;

/**
 * How early a car has to commit to a stop. Before the opening it brakes on the
 * straight, inside the opening it crosses the wall gap, and any later than
 * this with the wall already alongside it gives the stop up for the lap.
 */
export const PIT_COMMIT = PIT_ENTRY_GAP - 2;

/** The first bay sits this far past the opening, clear of the wall. */
export const PIT_BOX_AFTER_ENTRY = PIT_ENTRY_GAP + 4;

/** Height and thickness of the solid pit wall, in metres. */
export const PIT_WALL_HEIGHT = 1.15;
export const PIT_WALL_THICKNESS = 0.55;

/** Samples between neighbouring bays. Ten bays fill the space between the two
 *  wall openings with enough room to drive in and out of each box. */
export const PIT_BAY_GAP = 5;
export const PIT_BAYS = 10;

/** How far from a bay's centre a car still counts as stopped in it (metres). */
export const PIT_BOX_RADIUS = 4;

export function inPitWindow(pit: PitLane, index: number, count: number): boolean {
  return ((index - pit.entry + count) % count) < pit.span;
}

/**
 * True along the stretch where the pit lane is separated from the circuit by
 * its wall. The two ends stay open so cars can cross in and out.
 */
export function inPitWall(pit: PitLane, index: number, count: number): boolean {
  const d = (index - pit.entry + count) % count;
  return d >= PIT_ENTRY_GAP && d <= pit.span - PIT_EXIT_GAP;
}

/** Sample index of one of the lane's bays, slot 0 being the player's. */
export function pitBay(pit: PitLane, slot: number, count: number): number {
  return (pit.boxIndex + PIT_BAY_GAP * slot) % count;
}

/** Signed distance (in samples) from a pit box, shortest way round. */
export function boxDistance(index: number, count: number, box: number): number {
  const d = (index - box + count) % count;
  return d > count / 2 ? d - count : d;
}
