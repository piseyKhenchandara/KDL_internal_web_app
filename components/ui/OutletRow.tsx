import { Outlet } from '@/lib/types';
import { OutletData, isOverdue, getOverdueDays, getDaysSinceLastOrder } from '@/lib/outletData';
import styles from './OutletRow.module.css';

interface OutletRowProps {
  outlet: Outlet;
  onClick: () => void;
  onViewHistory?: () => void;
  data?: OutletData;
}

function formatDays(days: number): string {
  if (days <= 0) return 'Today';
  if (days === 1) return '1 day';
  if (days < 7) return `${days} days`;
  const weeks = Math.floor(days / 7);
  if (weeks === 1) return '1 week';
  if (weeks < 4) return `${weeks} weeks`;
  const months = Math.floor(days / 30);
  if (months === 1) return '1 month';
  return `${months} months`;
}

export default function OutletRow({ outlet, onClick, onViewHistory, data }: OutletRowProps) {
  const overdue = data ? isOverdue(data) : false;
  const overdueDays = data ? getOverdueDays(data) : 0;
  const daysSince = data ? getDaysSinceLastOrder(data) : 0;
  const cycleDays = data?.cycleDays || 0;

  return (
    <div className={`${styles.row} ${overdue ? styles.overdue : ''}`}>
      <button
        className={styles.historyBtn}
        onClick={(e) => { e.stopPropagation(); onViewHistory?.(); }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      </button>
      <div className={styles.main} onClick={onClick}>
        <div className={styles.info}>
          <b>{outlet.name}</b>
          <span>{outlet.area} • {outlet.code}</span>
        </div>
      </div>
      <div className={styles.statusArea}>
        {overdue ? (
          <div className={styles.overdueBadge}>
            <span className={styles.overdueDays}>{overdueDays}ថ្ងៃ</span>
          </div>
        ) : (
          <div className={styles.normalBadge}>
            <span className={styles.daysText}>{formatDays(daysSince)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
