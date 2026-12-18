export interface FinishCandidate {
  finished: boolean;
  retired: boolean;
  finishTime: number;
  progress: number;
  penalty: number;
}

export interface ClassifiedFinish<T> {
  car: T;
  totalTime: number | null;
}

/**
 * Sorts a live field into a classification. Cars still on track receive a
 * projected finish time; only cars that actually retired are classified DNF.
 */
export function classifyFinishOrder<T extends FinishCandidate>(
  cars: readonly T[],
  projectFinish: (car: T) => number,
): Array<ClassifiedFinish<T>> {
  return cars
    .map((car) => ({
      car,
      totalTime: car.retired
        ? null
        : car.finished
          ? car.finishTime
          : projectFinish(car) + car.penalty,
    }))
    .sort((a, b) => {
      if (a.car.retired !== b.car.retired) return a.car.retired ? 1 : -1;
      const aTime = a.totalTime ?? Number.POSITIVE_INFINITY;
      const bTime = b.totalTime ?? Number.POSITIVE_INFINITY;
      if (aTime !== bTime) return aTime - bTime;
      return b.car.progress - a.car.progress;
    });
}
