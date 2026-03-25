import { FC, useMemo } from 'react';
import styles from './DonutChart.module.css';
import { AlgorithmSlice } from 'types';
import { ALGORITHM_COLORS, DONUT_LABEL_COLOR, DONUT_TRACK_COLOR } from 'constants/algorithms';

interface DonutChartProps {
  slices: AlgorithmSlice[];
}

const SIZE = 200;
const STROKE_WIDTH = 28;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 4;
const PADDING = 40;
const LABEL_RADIUS = RADIUS + STROKE_WIDTH / 2 + 20;
const VIEWBOX = `${-PADDING} ${-PADDING} ${SIZE + PADDING * 2} ${SIZE + PADDING * 2}`;

interface ComputedSlice extends AlgorithmSlice {
  color: string;
  offset: number;
  length: number;
  pct: number;
  labelX: number;
  labelY: number;
}

function computeVisualSlices(slices: AlgorithmSlice[]): ComputedSlice[] {
  const total = slices.reduce((sum, s) => sum + s.count, 0);
  if (total === 0) return [];

  const availableCircumference = CIRCUMFERENCE - GAP * slices.length;
  const gapRad = (GAP / CIRCUMFERENCE) * (2 * Math.PI);
  let angleRad = -Math.PI / 2;

  return slices.map((slice, i) => {
    const fraction = slice.count / total;
    const segLength = fraction * availableCircumference;
    const midAngle = angleRad + (fraction * (availableCircumference / CIRCUMFERENCE) * 2 * Math.PI) / 2;

    const result: ComputedSlice = {
      ...slice,
      color: ALGORITHM_COLORS[i % ALGORITHM_COLORS.length],
      offset: CIRCUMFERENCE + (angleRad / (2 * Math.PI)) * CIRCUMFERENCE,
      length: segLength,
      pct: Math.round(fraction * 100),
      labelX: SIZE / 2 + LABEL_RADIUS * Math.cos(midAngle),
      labelY: SIZE / 2 + LABEL_RADIUS * Math.sin(midAngle),
    };

    angleRad += fraction * (availableCircumference / CIRCUMFERENCE) * 2 * Math.PI + gapRad;
    return result;
  });
}

const DonutChart: FC<DonutChartProps> = ({ slices }) => {
  const computed = useMemo(() => computeVisualSlices(slices), [slices]);

  return (
    <div className={styles.wrapper}>
      <svg
        viewBox={VIEWBOX}
        className={styles.svg}
        aria-label="Ramp algorithm distribution donut chart"
        role="img"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={DONUT_TRACK_COLOR}
          strokeWidth={STROKE_WIDTH}
        />

        {computed.map((slice) => (
          <g key={slice.algorithm}>
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke={slice.color}
              strokeWidth={STROKE_WIDTH}
              strokeDasharray={`${slice.length} ${CIRCUMFERENCE}`}
              strokeDashoffset={slice.offset}
              strokeLinecap="butt"
              className={styles.segment}
            />
            {slice.pct > 0 && (
              <text
                x={slice.labelX}
                y={slice.labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                className={styles.label}
                fill={DONUT_LABEL_COLOR}
              >
                {slice.pct}%
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};

export default DonutChart;
