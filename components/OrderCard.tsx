'use client';

import styles from './OrderCard.module.css';

export interface OrderItem {
  name: string;
  qty: number;
  freeQty?: number;
}

export interface OrderData {
  id: string;
  date: string;
  storeName: string;
  storePhone?: string;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  items: OrderItem[];
  totalCases: number;
  totalRingpull?: number;
}

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string }> = {
  pending: {
    label: 'Pending',
    bg: '#FAEEDA',
    text: '#854F0B',
  },
  accepted: {
    label: 'Accepted',
    bg: '#E6F1FB',
    text: '#0C447C',
  },
  completed: {
    label: 'Delivered',
    bg: '#C0DD97',
    text: '#173404',
  },
  cancelled: {
    label: 'Cancelled',
    bg: '#E5E7EB',
    text: '#6B7280',
  },
};

interface OrderCardProps {
  order: OrderData;
  onStatusChange?: (orderId: string, status: string) => void;
}

export default function OrderCard({ order, onStatusChange }: OrderCardProps) {
  const status = STATUS_CONFIG[order.status];

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.date}>{order.date}</span>
          <span className={styles.separator}>·</span>
          <span className={styles.storeName}>{order.storeName}</span>
          {order.storePhone && (
            <a href={`tel:${order.storePhone}`} className={styles.phoneBtn}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#173404" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          )}
        </div>
        <span className={styles.statusBadge} style={{ background: status.bg, color: status.text }}>
          {status.label}
        </span>
      </div>
      <div className={styles.body}>
        {order.items.map((item, i) => (
          <div key={i} className={styles.itemRow}>
            <span className={styles.itemName}>{item.name}</span>
            <span className={styles.itemQty}>x{item.qty}{item.freeQty ? ` (+${item.freeQty})` : ''}</span>
          </div>
        ))}
        <div className={styles.divider} />
        <div className={styles.totalRow}>
          <span className={styles.totalText}>{order.totalCases} កេស{order.totalRingpull ? ` + ${order.totalRingpull} កង់` : ''}</span>
        </div>
        {order.status === 'accepted' && onStatusChange && (
          <div className={styles.actions}>
            <button className={styles.confirmBtn} onClick={() => onStatusChange(order.id, 'completed')}>
              Completed
            </button>
            <button className={styles.cancelBtn} onClick={() => onStatusChange(order.id, 'cancelled')}>
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Sample data for testing
export const SAMPLE_ORDERS: OrderData[] = [
  {
    id: 'ORD-001',
    date: '9/4/2026',
    storeName: 'ខាណាក់7777',
    storePhone: '+85517600100',
    status: 'pending',
    items: [
      { name: 'ទឹកកម្ពុជា ១៥០០ ម.ល', qty: 200, freeQty: 75 },
      { name: 'ទឹកកម្ពុជា ៦០០ ម.ល', qty: 100, freeQty: 30 },
    ],
    totalCases: 300,
  },
  {
    id: 'ORD-002',
    date: '9/3/2026',
    storeName: 'ចែអុីម',
    storePhone: '+85512345678',
    status: 'accepted',
    items: [
      { name: 'ស្រាកម្ពុជា កែង ៦៥០ ម.ល', qty: 150, freeQty: 50 },
    ],
    totalCases: 150,
  },
  {
    id: 'ORD-003',
    date: '9/2/2026',
    storeName: 'ចែ ចន្ធី',
    storePhone: '+85517600100',
    status: 'completed',
    items: [
      { name: 'ទឹកកម្ពុជា ១៥០០ ម.ល', qty: 400, freeQty: 160 },
      { name: 'ទឹកកម្ពុជា ៦០០ ម.ល', qty: 200, freeQty: 70 },
    ],
    totalCases: 600,
  },
  {
    id: 'ORD-004',
    date: '9/1/2026',
    storeName: 'ស្រី រត្ន័',
    storePhone: '+85512345678',
    status: 'completed',
    items: [
      { name: 'ទឹកអ៊ីស៊ី អូរីនិច ២៥០ ម.ល', qty: 500 },
      { name: 'ទឹកអ៊ីស៊ី ក្រហម ២៥០ ម.ល', qty: 300 },
    ],
    totalCases: 800,
    totalRingpull: 200,
  },
  {
    id: 'ORD-005',
    date: '8/30/2026',
    storeName: 'វិត ចិន',
    storePhone: '+85517600100',
    status: 'pending',
    items: [
      { name: 'ស្រាកម្ពុជា ឡៃត ៣៣០ ម.ល', qty: 100, freeQty: 30 },
    ],
    totalCases: 100,
  },
  {
    id: 'ORD-006',
    date: '8/29/2026',
    storeName: 'សាភា',
    storePhone: '+85512345678',
    status: 'accepted',
    items: [
      { name: 'ទឹកកម្ពុជា ១៥០០ ម.ល', qty: 250, freeQty: 100 },
      { name: 'ទឹកអ៊ីស៊ី ហ្គ្រេប ២៥០ ម.ល', qty: 150 },
    ],
    totalCases: 400,
  },
];
