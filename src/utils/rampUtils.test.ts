import { computeSlices } from './rampUtils';
import { ALGORITHM_ORDER } from 'constants/algorithms';

describe('computeSlices', () => {
  it('counts each algorithm correctly', () => {
    const ramps = [
      { id: '1', algorithm: 'Algorithm 1' },
      { id: '2', algorithm: 'Algorithm 1' },
      { id: '3', algorithm: 'Algorithm 2' },
    ];

    const slices = computeSlices(ramps);

    expect(slices.find((s) => s.algorithm === 'Algorithm 1')?.count).toBe(2);
    expect(slices.find((s) => s.algorithm === 'Algorithm 2')?.count).toBe(1);
  });

  it('returns a slice for every algorithm in order, even those with zero ramps', () => {
    const slices = computeSlices([]);

    expect(slices.map((s) => s.algorithm)).toEqual([...ALGORITHM_ORDER]);
    slices.forEach((s) => expect(s.count).toBe(0));
  });

  it('ignores ramps with an algorithm not in the known list', () => {
    const ramps = [
      { id: '1', algorithm: 'Algorithm 1' },
      { id: '2', algorithm: 'Unknown Algorithm' },
    ];

    const slices = computeSlices(ramps);
    const total = slices.reduce((sum, s) => sum + s.count, 0);

    expect(total).toBe(1);
    expect(slices.find((s) => s.algorithm === 'Algorithm 1')?.count).toBe(1);
  });
});
