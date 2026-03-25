export interface Ramp {
  id: string;
  algorithm: string;
}

export interface AlgorithmSlice {
  algorithm: string;
  count: number;
}

export type DotColor = 'red' | 'yellow';

export interface DelayedRoute {
  id: string;
  dotColor: DotColor;
  routeName: string;
  distanceKm: number;
  subRoutes: string[];
  delayMin: number;
}

export interface WeatherStat {
  label: string;
  value: string;
}
