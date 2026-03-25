import { Ramp } from 'types';
import { ALGORITHM_ORDER } from 'constants/algorithms';

// Simulates a live ramp feed — fires onUpdate every 500ms with 50 ramps,
// each randomly assigned one of 5 algorithms. Returns a cleanup function.
function getRampAlgorithms(onUpdate: (ramps: Ramp[]) => void): () => void {
  const count = 50;

  const intervalId = setInterval(() => {
    const ramps: Ramp[] = [];
    for (let i = 0; i < count; i++) {
      ramps.push({
        id: `ramp-${i}`,
        algorithm: ALGORITHM_ORDER[Math.floor(Math.random() * ALGORITHM_ORDER.length)],
      });
    }
    onUpdate(ramps);
  }, 500);

  return () => clearInterval(intervalId);
}

export default getRampAlgorithms;
