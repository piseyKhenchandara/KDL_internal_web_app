'use client';

import { useRouter } from 'next/navigation';
import styles from './ConfirmScreen.module.css';

export default function ConfirmScreen() {
  const router = useRouter();

  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <div className={styles.animationContainer}>
          <div className={styles.ripple} />
          <div className={styles.ripple} />
          <div className={styles.ripple} />
          <img src="/thanks_image.png" alt="អរគុណ" className={styles.thanksImg} />
        </div>
        <h1 className={styles.thanksText}>សូមអរគុណ!</h1>
        <p className={styles.subText}>ការកម្មង់របស់អ្នកត្រូវបានរក្សាទុករួចរាល់</p>
        <button
          className={styles.newOrderBtn}
          onClick={() => router.push('/')}
        >
          ចាប់ផ្តើមការកម្មង់ថ្មី
        </button>
      </div>
    </div>
  );
}
