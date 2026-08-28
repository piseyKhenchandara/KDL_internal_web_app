'use client';

import styles from './Charts.module.css';

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  segments: DonutSegment[];
  centerLabel: string;
  centerValue: number | string;
  size?: number;
}

/**
 * Simple SVG ring chart, no charting library required.
 * Built for a single glance: total in the middle, proportion in the ring.
 */
export default function DonutChart({ segments, centerLabel, centerValue, size = 132 }: DonutChartProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeWidth = 16;

  let cumulative = 0;

  return (
    <div className={styles.donutWrap}>
      <svg width={size} height={size} viewBox="0 0 120 120" className={styles.donutSvg}>
        <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--chart-track, #EEF0F3)" strokeWidth={strokeWidth} />
        {total > 0 &&
          segments.map((seg, i) => {
            if (seg.value === 0) return null;
            const fraction = seg.value / total;
            const dash = fraction * circumference;
            const gap = circumference - dash;
            const offset = circumference * 0.25 - cumulative; // start at 12 o'clock
            cumulative += dash;
            return (
              <circle
                key={i}
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={offset}
                strokeLinecap="butt"
              />
            );
          })}
        <text x="60" y="56" textAnchor="middle" className={styles.donutValue}>
          {centerValue}
        </text>
        <text x="60" y="74" textAnchor="middle" className={styles.donutLabel}>
          {centerLabel}
        </text>
      </svg>

      <ul className={styles.legend}>
        {segments.map((seg) => (
          <li key={seg.label} className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: seg.color }} />
            <span className={styles.legendLabel}>{seg.label}</span>
            <span className={styles.legendValue}>{seg.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}