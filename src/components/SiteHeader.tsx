import styles from './SiteHeader.module.css';

interface Props {
  name: string;
  onNameChange: (name: string) => void;
  onExport: () => void;
  onReset: () => void;
  lastSaved: string | null;
}

export default function SiteHeader({ name, onNameChange, onExport, onReset, lastSaved }: Props) {
  return (
    <header className={styles.header}>
      <div className={styles.eyebrow}>Curriculum Audit · CAGED System</div>
      <h1 className={styles.h1}>The Filing Cabinet</h1>
      <p className={styles.lede}>
        A self-assessment of your proficiency across every essential technique and every CAGED shape.
        Tap each cell to mark your level. Your progress saves automatically.
      </p>
      <div className={styles.actions}>
        <input
          type="text"
          className={styles.nameInput}
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
        />
        <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onExport}>
          Export results
        </button>
        <button className={styles.btn} onClick={onReset}>
          Reset
        </button>
        {lastSaved && <span className={styles.lastSaved}>{lastSaved}</span>}
      </div>
    </header>
  );
}
