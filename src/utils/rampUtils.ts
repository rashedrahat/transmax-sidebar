import { Ramp, AlgorithmSlice } from 'types';
import { ALGORITHM_ORDER } from 'constants/algorithms';

export function computeSlices(ramps: Ramp[]): AlgorithmSlice[] {
  const counts: Record<string, number> = {};
  ALGORITHM_ORDER.forEach((a) => (counts[a] = 0));
  ramps.forEach((r) => {
    if (counts[r.algorithm] !== undefined) counts[r.algorithm]++;
  });

  return ALGORITHM_ORDER.map((algorithm) => ({
    algorithm,
    count: counts[algorithm],
  }));
}
