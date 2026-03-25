import { DelayedRoute, DotColor } from 'types';

export const ROUTES: DelayedRoute[] = [
  {
    id: '1',
    dotColor: 'red',
    routeName: 'Monash Fwy Out',
    distanceKm: 13,
    subRoutes: ['Kings Way', 'EastLink'],
    delayMin: 45,
  },
  {
    id: '2',
    dotColor: 'red',
    routeName: 'Monash Fwy Out',
    distanceKm: 15,
    subRoutes: ['Kings Way', 'EastLink'],
    delayMin: 28,
  },
  {
    id: '3',
    dotColor: 'yellow',
    routeName: 'Western Ring Rd',
    distanceKm: 5,
    subRoutes: ['West Gate Fwy', 'Western Fwy'],
    delayMin: 5,
  },
  {
    id: '4',
    dotColor: 'yellow',
    routeName: 'Eastern Fwy',
    distanceKm: 15,
    subRoutes: ['Hoddle St', 'Springvale Rd'],
    delayMin: 25,
  },
];

export const DOT_COLORS: Record<DotColor, string> = {
  red: '#e53e3e',
  yellow: '#f6c90e',
};
