import { PRESETS } from '../src/track/presets';
import { runBenchmark, type BenchmarkResult } from '../src/game/benchmark';
import type { Difficulty } from '../src/types';

const args = process.argv.slice(2);
const lapsArg = args.find((a) => a.startsWith('--laps='));
const laps = lapsArg ? Math.max(1, Number(lapsArg.split('=')[1]) || 3) : 3;
const diffArg = args.find((a) => a.startsWith('--difficulty='));
const difficulty = (diffArg?.split('=')[1] as Difficulty) || 'pro';
const only = args.filter((a) => !a.startsWith('--')).map((a) => a.toLowerCase());
const tracks = PRESETS.filter(
  (p) => p.builtin && (only.length === 0 || only.some((q) => p.id.includes(q) || p.name.toLowerCase().includes(q))),
);

function fmt(value: number | null, digits = 2): string {
  return value === null || !Number.isFinite(value) ? '—' : value.toFixed(digits);
}

function print(result: BenchmarkResult): void {
  const avgLap = result.drivers
    .map((d) => d.averageLapTime)
    .filter((x): x is number => x !== null);
  const consistency = result.drivers
    .map((d) => d.lapStdDev)
    .filter((x): x is number => x !== null);
  const avg = (list: number[]) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : null);
  const retirement = result.drivers.filter((d) => d.retired).length;

  console.log(`\n=== ${result.trackName} (${(result.trackLength / 1000).toFixed(2)} km, ${result.laps} laps, ${result.difficulty}) ===`);
  const gapLabel =
    result.p1ToP10Gap !== null
      ? `P1-P10=${fmt(result.p1ToP10Gap, 1)}s`
      : `P1-Last=${fmt(result.p1ToLastFinisherGap, 1)}s`;
  console.log(
    `avgLap=${fmt(avg(avgLap))}s avgSpeed=${fmt(result.averageSpeedKmh, 1)}km/h ` +
    `${gapLabel} overtakes=${result.overtakes} collisions=${result.collisions} ` +
    `offTrack=${result.offTrackIncidents} DNF=${result.dnfCount} avgFollow=${fmt(result.averageFollowingSeconds, 1)}s ` +
    `lapStdDev=${fmt(avg(consistency))}s`,
  );
  console.log('  driver       style         laps  avgLap  best    std   avgKm/h maxKm/h brake% follow(s) off col');
  for (const d of [...result.drivers].sort((a, b) => (a.finishTime ?? 1e9) - (b.finishTime ?? 1e9))) {
    console.log(
      `  ${d.name.padEnd(12)} ${d.personality.padEnd(13)} ${String(d.lapsCompleted).padStart(4)} ` +
      `${fmt(d.averageLapTime).padStart(7)} ${fmt(d.bestLap).padStart(7)} ${fmt(d.lapStdDev).padStart(6)} ` +
      `${d.averageSpeedKmh.toFixed(1).padStart(7)} ${d.maxSpeedKmh.toFixed(0).padStart(7)} ` +
      `${(d.brakingShare * 100).toFixed(1).padStart(5)} ${d.followingSeconds.toFixed(1).padStart(9)} ` +
      `${String(d.offTrackIncidents).padStart(3)} ${String(d.collisions).padStart(3)} ` +
      `${d.retired ? 'DNF' : d.finished ? 'FIN' : 'RUN'}`,
    );
  }
  if (retirement > 0) console.log(`  retirements: ${retirement}`);
}

for (const track of tracks) {
  const result = runBenchmark({ trackDef: track, laps, difficulty, seed: 11 });
  print(result);
}
