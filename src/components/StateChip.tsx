import type { CellState } from '@/lib/types';
import { STATE_LABELS } from '@/lib/schema';
import styles from './StateChip.module.css';

interface Props {
  state: CellState;
  disabled?: boolean;
  onClick: () => void;
}

export default function StateChip({ state, disabled, onClick }: Props) {
  if (disabled) {
    return (
      <button className={`${styles.chip} ${styles.disabled}`} disabled>
        —
      </button>
    );
  }

  const cls = state !== 'unset' ? styles[state] : '';
  return (
    <button className={`${styles.chip} ${cls}`} onClick={onClick}>
      {STATE_LABELS[state]}
    </button>
  );
}
