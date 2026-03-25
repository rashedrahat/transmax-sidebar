import { FC } from 'react';
import styles from './Sidebar.module.css';
import WeatherWidget from 'components/WeatherWidget/WeatherWidget';
import DelayedRoutes from 'components/DelayedRoutes/DelayedRoutes';
import RampChart from 'components/RampChart/RampChart';

const Sidebar: FC = () => {
  return (
    <aside className={styles.sidebar} aria-label="Situational awareness dashboard">
      <WeatherWidget />
      <div className={styles.section}>
        <DelayedRoutes />
      </div>
      <div className={styles.section}>
        <RampChart />
      </div>
    </aside>
  );
};

export default Sidebar;
