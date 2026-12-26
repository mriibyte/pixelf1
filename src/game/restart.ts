import type { GameMode } from '../types';

export interface RestartContext {
  mode: GameMode;
  targetMode: GameMode;
  gridOrder: string[] | null;
  scoringRound: number | null;
}

/**
 * Build the Race options for a restart from the pause menu so a qualifying
 * session keeps its target mode and a race keeps its grid and scoring state.
 */
export function restartOptions(ctx: RestartContext): {
  targetMode?: GameMode;
  gridOrder?: string[];
  scoring?: boolean;
} {
  if (ctx.mode === 'qualifying') {
    return { targetMode: ctx.targetMode };
  }
  return {
    gridOrder: ctx.gridOrder ?? undefined,
    scoring: ctx.mode === 'championship' ? ctx.scoringRound !== null : undefined,
  };
}
