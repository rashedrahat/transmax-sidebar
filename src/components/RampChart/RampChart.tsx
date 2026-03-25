import { FC, useState, useEffect } from 'react';
import SectionCard from 'components/SectionCard/SectionCard';
import DonutChart from './DonutChart/DonutChart';
import getRampAlgorithms from 'api/getRampAlgorithms';
import { computeSlices } from 'utils/rampUtils';
import { AlgorithmSlice } from 'types';
import { ALGORITHM_ORDER } from 'constants/algorithms';

const INITIAL_SLICES: AlgorithmSlice[] = ALGORITHM_ORDER.map((algorithm) => ({
  algorithm,
  count: 0,
}));

const RampChart: FC = () => {
  const [slices, setSlices] = useState<AlgorithmSlice[]>(INITIAL_SLICES);

  useEffect(() => {
    const cleanup = getRampAlgorithms((ramps) => {
      setSlices(computeSlices(ramps));
    });
    return cleanup;
  }, []);

  return (
    <SectionCard title="RAMP CHART">
      <DonutChart slices={slices} />
    </SectionCard>
  );
};

export default RampChart;
