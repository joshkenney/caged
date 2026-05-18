import type { Category } from '@/lib/schema';
import type { ProgressMap } from '@/lib/types';
import { getCategoryStats } from '@/lib/stats';
import TechniqueMatrix from './TechniqueMatrix';
import styles from './CategoryCard.module.css';

interface Props {
  category: Category;
  progress: ProgressMap;
  isOpen: boolean;
  onToggle: () => void;
  onCellClick: (categoryId: string, rowName: string, colIndex: number) => void;
}

const CIRCUMFERENCE = 2 * Math.PI * 26;

export default function CategoryCard({ category, progress, isOpen, onToggle, onCellClick }: Props) {
  const stats = getCategoryStats(category, progress);
  const pct = Math.round(stats.score * 100);
  const offset = CIRCUMFERENCE * (1 - stats.score);
  const yesPct = stats.total > 0 ? (stats.yes / stats.total) * 100 : 0;
  const progPct = stats.total > 0 ? (stats.progress / stats.total) * 100 : 0;

  return (
    <div className={`${styles.category} ${isOpen ? styles.open : ''}`}>
      <div className={styles.header} onClick={onToggle} role="button" aria-expanded={isOpen}>
        <div className={styles.titleWrap}>
          <div className={styles.title}>{category.name}</div>
          <div className={styles.meta}>
            {category.rows.length} TECHNIQUES × {category.columns.length} SHAPES · {stats.total} CELLS
          </div>
        </div>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle className={styles.ringTrack} cx="32" cy="32" r="26" />
          <circle
            className={styles.ringFill}
            cx="32"
            cy="32"
            r="26"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
          />
          <text className={styles.ringPct} x="32" y="36" textAnchor="middle">
            {pct}%
          </text>
        </svg>
        <div className={styles.toggleIcon}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <div className={styles.body}>
        <TechniqueMatrix category={category} progress={progress} onCellClick={onCellClick} />
        <div className={styles.categoryBar}>
          <div className={styles.cbYes} style={{ width: `${yesPct}%` }} />
          <div className={styles.cbProgress} style={{ width: `${progPct}%` }} />
        </div>
        <div className={styles.summary}>
          <span>
            <strong>{stats.yes}</strong> know it
          </span>
          <span>
            <strong>{stats.progress}</strong> in progress
          </span>
          <span>
            <strong>{stats.unset}</strong> not yet rated
          </span>
        </div>
      </div>
    </div>
  );
}
