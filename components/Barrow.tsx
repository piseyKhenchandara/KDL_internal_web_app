'use client';

import styles from './Charts.module.css';

interface BarRowProps {
  label: string;
  sublabel?: string;
  value: number;
  max: number;
  displayValue: string;
  color: string;
  /** A district/product with no data at all — shown as a dashed empty row, not a zero-width bar. */
  isEmpty?: boolean;
}

// Below this, a bar is too narrow for white text to sit inside it legibly —
// the label falls back to dark text just outside the fill instead.
const MIN_INSIDE_PCT = 30;

export default function BarRow({ label, sublabel, value, max, displayValue, color, isEmpty }: BarRowProps) {
  if (isEmpty) {
    return (
      <div className={styles.barRow}>
        <div className={styles.barTrackFull + ' ' + styles.barTrackDashed}>
          <span className={styles.labelOutside}>
            {label}
            {sublabel && <span className={styles.sublabelInline}> · {sublabel}</span>}
          </span>
        </div>
        <span className={styles.barValue}>{displayValue}</span>
      </div>
    );
  }

  const pct = max > 0 ? Math.min(100, Math.max((value / max) * 100, value > 0 ? 4 : 0)) : 0;
  const labelFitsInside = pct >= MIN_INSIDE_PCT;

  return (
    <div className={styles.barRow}>
      <div className={styles.barTrackFull}>
        <div
          className={styles.barFillFull}
          style={{ width: `${pct}%`, background: value > 0 ? color : 'var(--chart-track, #EEF0F3)' }}
        >
          {labelFitsInside && (
            <span className={styles.labelInside}>
              {label}
              {sublabel && <span className={styles.sublabelInline}> · {sublabel}</span>}
            </span>
          )}
        </div>
        {!labelFitsInside && (
          <span className={styles.labelOutside} style={{ left: `calc(${pct}% + 8px)` }}>
            {label}
            {sublabel && <span className={styles.sublabelInline}> · {sublabel}</span>}
          </span>
        )}
      </div>
      <span className={styles.barValue}>{displayValue}</span>
    </div>
  );
}