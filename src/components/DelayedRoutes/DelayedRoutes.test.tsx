import { render, screen, fireEvent } from '@testing-library/react';
import DelayedRoutes from './DelayedRoutes';
import { ROUTES } from 'constants/routes';

describe('DelayedRoutes', () => {
  it('renders all route items with correct names, distances, and delays', () => {
    render(<DelayedRoutes />);

    const items = screen.getAllByTestId('route-item');
    expect(items).toHaveLength(ROUTES.length);

    ROUTES.forEach((route) => {
      const names = screen.getAllByText(route.routeName);
      expect(names.length).toBeGreaterThan(0);
    });

    // 13 km and 5 km appear once each; 15 km appears on two routes
    expect(screen.getByText('13 km')).toBeInTheDocument();
    expect(screen.getAllByText('15 km')).toHaveLength(2);
    expect(screen.getByText('5 km')).toBeInTheDocument();

    const delays = screen.getAllByTestId('route-delay');
    const delayTexts = delays.map((el) => el.textContent);
    expect(delayTexts).toContain('45min');
    expect(delayTexts).toContain('28min');
    expect(delayTexts).toContain('5min');
    expect(delayTexts).toContain('25min');
  });

  it('renders red and yellow status dots for the correct routes', () => {
    render(<DelayedRoutes />);

    const redDots = screen.getAllByTestId('dot-red');
    const yellowDots = screen.getAllByTestId('dot-yellow');

    expect(redDots).toHaveLength(ROUTES.filter((r) => r.dotColor === 'red').length);
    expect(yellowDots).toHaveLength(ROUTES.filter((r) => r.dotColor === 'yellow').length);

    redDots.forEach((dot) => {
      expect(dot).toHaveStyle({ backgroundColor: '#e53e3e' });
    });

    yellowDots.forEach((dot) => {
      expect(dot).toHaveStyle({ backgroundColor: '#f6c90e' });
    });
  });

  it('collapses and hides the route list when the header is clicked', () => {
    render(<DelayedRoutes />);

    const header = screen.getByRole('button', { name: /delayed routes/i });

    expect(header).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(header);
    expect(header).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(header);
    expect(header).toHaveAttribute('aria-expanded', 'true');
  });
});
