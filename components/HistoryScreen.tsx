'use client';

import { Outlet } from '@/lib/types';
import TopBar from './ui/TopBar';
import IconButton from './ui/IconButton';
import styles from './HistoryScreen.module.css';

interface HistoryScreenProps {
  outlet: Outlet;
  onBack: () => void;
}

const SAMPLE_ORDERS = [
  { id: '1024', date: '15/08/2026', items: 3, cases: 120, status: 'បានបញ្ជាក់' },
  { id: '1018', date: '10/08/2026', items: 5, cases: 250, status: 'បានបញ្ជាក់' },
  { id: '1011', date: '03/08/2026', items: 2, cases: 80, status: 'បានបញ្ជាក់' },
  { id: '1005', date: '28/07/2026', items: 4, cases: 200, status: 'បានបញ្ជាក់' },
  { id: '0998', date: '20/07/2026', items: 3, cases: 150, status: 'បានបញ្ជាក់' },
];

export default function HistoryScreen({ outlet, onBack }: HistoryScreenProps) {
  return (
    <>
      <TopBar>
        <IconButton onClick={onBack}>
          <svg viewBox="0 0 24 24">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </IconButton>
        <div className={styles.titles}>
          <h1>ប្រវត្តិការកម្មង់</h1>
          <p>{outlet.name}</p>
        </div>
      </TopBar>

      <div className={styles.bodyScroll}>
        {SAMPLE_ORDERS.map((order) => (
          <div key={order.id} className={styles.orderCard}>
            <div className={styles.orderHeader}>
              <span className={styles.orderId}>ការកម្មង់ #{order.id}</span>
              <span className={styles.orderStatus}>{order.status}</span>
            </div>
            <div className={styles.orderDate}>{order.date}</div>
            <div className={styles.orderFooter}>
              <span>{order.items} មុខទំនិញ · {order.cases} កេស</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
