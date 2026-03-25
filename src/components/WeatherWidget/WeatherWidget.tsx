import { FC } from 'react';
import { CloudSun, Sun } from 'lucide-react';
import styles from './WeatherWidget.module.css';
import { WEATHER_STATS } from 'constants/weather';

const WeatherWidget: FC = () => (
  <div className={styles.widget}>
    <div className={styles.main}>
      <div className={styles.leftCol}>
        <span className={styles.city}>Melbourne</span>
        <span className={styles.temp}>32°</span>
        <span className={styles.datetime}>Tue 16th &nbsp;&nbsp; 3:46 PM</span>
      </div>
      <div className={styles.rightCol}>
        <CloudSun size={84} strokeWidth={1} color="white" />
      </div>
    </div>

    <div className={styles.divider} />

    <div className={styles.stats}>
      {WEATHER_STATS.map((stat) => (
        <div key={stat.label} className={styles.statRow}>
          <span className={styles.statLabel}>{stat.label}</span>
          <span className={styles.statValue}>
            {stat.value}
            {stat.label === 'Tomorrow' && (
              <Sun size={14} strokeWidth={1.5} color="white" />
            )}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default WeatherWidget;
