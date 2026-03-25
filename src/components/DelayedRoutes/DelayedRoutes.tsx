import { FC, Fragment } from 'react';
import { ArrowDown } from 'lucide-react';
import SectionCard from 'components/SectionCard/SectionCard';
import styles from './DelayedRoutes.module.css';
import { ROUTES, DOT_COLORS } from 'constants/routes';
import { COLOR_MUTED } from 'constants/colors';

const DelayedRoutes: FC = () => (
  <SectionCard title="DELAYED ROUTES">
    <div className={styles.list}>
      {ROUTES.map((route, index) => (
        <Fragment key={route.id}>
          <div
            className={styles.item}
            data-testid="route-item"
            style={{ animationDelay: `${index * 0.07}s` }}
          >
            <div className={styles.itemTop}>
              <div className={styles.itemLeft}>
                <span
                  className={styles.dot}
                  style={{ backgroundColor: DOT_COLORS[route.dotColor] }}
                  data-testid={`dot-${route.dotColor}`}
                />
                <span className={styles.routeName}>{route.routeName}</span>
              </div>
              <span className={styles.distance} data-testid="route-distance">
                {route.distanceKm} km
              </span>
            </div>

            <div className={styles.itemBottom}>
              <div className={styles.subRouteGroup}>
                <ArrowDown size={14} color={COLOR_MUTED} strokeWidth={1.5} className={styles.arrow} />
                <div className={styles.subRoutes}>
                  {route.subRoutes.map((sr) => (
                    <span key={sr} className={styles.subRoute}>{sr}</span>
                  ))}
                </div>
              </div>
              <div className={styles.delay} data-testid="route-delay">
                <span className={styles.delayNumber}>{route.delayMin}</span>
                <span className={styles.delayUnit}>min</span>
              </div>
            </div>
          </div>
          {index < ROUTES.length - 1 && <div className={styles.divider} />}
        </Fragment>
      ))}
    </div>
  </SectionCard>
);

export default DelayedRoutes;
