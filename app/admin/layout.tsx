'use client';

import { usePathname, useRouter } from 'next/navigation';
import { ReactNode } from 'react';
import styles from './admin.module.css';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // Only show header for sub-pages (not /admin itself)
  const isSubPage = pathname !== '/admin';

  if (!isSubPage) {
    return <div className={styles.wrapper}>{children}</div>;
  }

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => router.push('/admin')} aria-label="ត្រឡប់">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <h1 className={styles.title}>គ្រប់គ្រង</h1>
        <button className={styles.manageBtn} onClick={() => router.push('/admin')}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
          </svg>
          <span className={styles.manageBtnText}>គ្រប់គ្រងកម្មវិធី</span>
        </button>
      </div>

      {/* Content */}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
