import type { Category } from '@/lib/schema';
import type { ProgressMap } from '@/lib/types';
import { getCellState } from '@/lib/stats';
import StateChip from './StateChip';
import styles from './TechniqueMatrix.module.css';

interface Props {
  category: Category;
  progress: ProgressMap;
  onCellClick: (categoryId: string, rowName: string, colIndex: number) => void;
}

export default function TechniqueMatrix({ category, progress, onCellClick }: Props) {
  return (
    <div className={styles.wrap}>
      <table className={styles.matrix}>
        <thead>
          <tr>
            <th className={styles.rowLabelCol}></th>
            {category.columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {category.rows.map((row) => (
            <tr key={row.name}>
              <td className={styles.rowLabel}>{row.name}</td>
              {category.columns.map((_, colIdx) => (
                <td key={colIdx} className={styles.cell}>
                  {row.unavailable.includes(colIdx) ? (
                    <StateChip state="unset" disabled onClick={() => {}} />
                  ) : (
                    <StateChip
                      state={getCellState(progress, category.id, row.name, colIdx)}
                      onClick={() => onCellClick(category.id, row.name, colIdx)}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
