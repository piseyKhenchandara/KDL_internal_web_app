'use client';

import styles from './PhoneFrame.module.css';

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.phone}>
      <div className={styles.notch} />
      <div className={styles.screen}>{children}</div>
    </div>
  );
}
