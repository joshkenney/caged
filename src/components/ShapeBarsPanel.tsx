import type { ShapeStat } from '@/lib/types';
import styles from './ShapeBarsPanel.module.css';

interface Props {
  shapeStats: Map<string, ShapeStat>;
}

export default function ShapeBarsPanel({ shapeStats }: Props) {
  return (
    <div className={styles.shapeBars}>
      {[...shapeStats.entries()].map(([shape, s]) => {
        const yesPct = s.total > 0 ? (s.yes / s.total) * 100 : 0;
        const progPct = s.total > 0 ? (s.progress / s.total) * 100 : 0;
        const score = s.total > 0 ? (s.yes + s.progress * 0.5) / s.total : 0;
        return (
          <div key={shape} className={styles.bar}>
            <div className={styles.label}>{shape}</div>
            <div className={styles.track}>
              <div className={styles.segYes} style={{ width: `${yesPct}%` }} />
              <div className={styles.segProgress} style={{ width: `${progPct}%` }} />
            </div>
            <div className={styles.pct}>{Math.round(score * 100)}%</div>
          </div>
        );
      })}
    </div>
  );
}
