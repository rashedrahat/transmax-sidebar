import { FC, ReactNode, useState, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './SectionCard.module.css';
import { COLOR_MUTED } from 'constants/colors';

interface SectionCardProps {
  title: string;
  children: ReactNode;
}

const SectionCard: FC<SectionCardProps> = ({ title, children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const uid = useId();
  const bodyId = `section-body-${uid.replace(/:/g, '')}`;

  return (
    <div className={styles.card}>
      <button
        className={styles.header}
        onClick={() => setCollapsed((prev) => !prev)}
        aria-expanded={!collapsed}
        aria-controls={bodyId}
      >
        <span className={styles.title}>{title}</span>
        <ChevronDown
          size={16}
          color={COLOR_MUTED}
          strokeWidth={3}
          className={`${styles.chevron} ${collapsed ? styles.chevronCollapsed : ''}`}
        />
      </button>

      <div
        id={bodyId}
        data-state={collapsed ? 'closed' : 'open'}
        className={`${styles.body} ${collapsed ? styles.bodyHidden : ''}`}
        aria-hidden={collapsed}
      >
        {children}
      </div>
    </div>
  );
};

export default SectionCard;
