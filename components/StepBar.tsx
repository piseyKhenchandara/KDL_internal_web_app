'use client';

import { Screen } from '@/lib/types';
import styles from './StepBar.module.css';

const STEPS: { key: Screen; label: string }[] = [
  { key: 'order', label: 'Sale Screen' },
  { key: 'depot', label: 'Depot Screen' },
];

export default function StepBar({ current }: { current: Screen }) {
  return (
    <div className={styles.steps}>
      {STEPS.map((step, i) => (
        <div
          key={step.key}
          className={`${styles.step} ${current === step.key ? styles.on : ''}`}
        >
          <span>{i + 1}</span>
          {step.label}
        </div>
      ))}
    </div>
  );
}
