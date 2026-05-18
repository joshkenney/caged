import type { ProgressMap } from '@/lib/types';
import { getOverallStats, getShapeStats } from '@/lib/stats';
import OverallRing from './OverallRing';
import ShapeBarsPanel from './ShapeBarsPanel';
import styles from './Dashboard.module.css';

interface Props {
  progress: ProgressMap;
}

export default function Dashboard({ progress }: Props) {
  const overall = getOverallStats(progress);
  const essentialStats = getShapeStats('essential', progress);
  const moreStats = getShapeStats('more', progress);

  return (
    <>
      <div className={styles.dashboard}>
        <div className={styles.panel}>
          <div className={styles.panelTitle}>Overall Proficiency</div>
          <div className={styles.panelSubtitle}>Weighted across all techniques and shapes</div>
          <OverallRing stats={overall} />
        </div>
        <div className={styles.panel}>
          <div className={styles.panelTitle}>Essential Technique</div>
          <div className={styles.panelSubtitle}>Scales, 7th chords, triads, and arpeggios by shape</div>
          <ShapeBarsPanel shapeStats={essentialStats} />
        </div>
      </div>
      <div className={styles.dashboardWide}>
        <div className={styles.panel}>
          <div className={styles.panelTitle}>More Technique</div>
          <div className={styles.panelSubtitle}>
            Shell chords, diminished 7th chords, and extended chords by shape
          </div>
          <ShapeBarsPanel shapeStats={moreStats} />
        </div>
      </div>
    </>
  );
}
