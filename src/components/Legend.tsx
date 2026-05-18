import styles from './Legend.module.css';

export default function Legend() {
  return (
    <div className={styles.legend}>
      <div className={styles.item}>
        <div className={`${styles.swatch} ${styles.swatchUnset}`} />
        Not yet rated
      </div>
      <div className={styles.item}>
        <div className={`${styles.swatch} ${styles.swatchProgress}`} />
        In progress
      </div>
      <div className={styles.item}>
        <div className={`${styles.swatch} ${styles.swatchYes}`} />
        Know it
      </div>
      <span className={styles.note}>
        Tap any cell to cycle through states · In-progress counts as half credit
      </span>
    </div>
  );
}
