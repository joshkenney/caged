import type { CategoryStat } from '@/lib/types';
import styles from './OverallRing.module.css';

const CIRCUMFERENCE = 2 * Math.PI * 60;

interface Props {
  stats: CategoryStat;
}

export default function OverallRing({ stats }: Props) {
  const pct = Math.round(stats.score * 100);
  const offset = CIRCUMFERENCE * (1 - stats.score);

  return (
    <div className={styles.overall}>
      <svg width="140" height="140" viewBox="0 0 140 140" style={{ flexShrink: 0 }}>
        <circle className={styles.ringTrack} cx="70" cy="70" r="60" />
        <circle
          className={styles.ringFill}
          cx="70"
          cy="70"
          r="60"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
        <text className={styles.ringPct} x="70" y="74" textAnchor="middle">
          {pct}%
        </text>
        <text className={styles.ringLabel} x="70" y="94" textAnchor="middle">
          PROFICIENCY
        </text>
      </svg>
      <div className={styles.stats}>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>
            <span className={`${styles.statDot} ${styles.dotYes}`} />
            Know it
          </span>
          <span className={styles.statVal}>
            {stats.yes} / {stats.total}
          </span>
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>
            <span className={`${styles.statDot} ${styles.dotProgress}`} />
            In progress
          </span>
          <span className={styles.statVal}>
            {stats.progress} / {stats.total}
          </span>
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>
            <span className={`${styles.statDot} ${styles.dotUnset}`} />
            Not yet rated
          </span>
          <span className={styles.statVal}>
            {stats.unset} / {stats.total}
          </span>
        </div>
      </div>
    </div>
  );
}
