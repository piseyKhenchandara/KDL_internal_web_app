'use client';

import { useMemo } from 'react';
import { Outlet, Product, CartItem } from '@/lib/types';
import styles from './ConfirmScreen.module.css';

interface ConfirmScreenProps {
  outlet: Outlet | null;
  cart: Record<string, number>;
  products: Product[];
  onNewOrder: () => void;
}

export default function ConfirmScreen({ outlet, cart, products, onNewOrder }: ConfirmScreenProps) {
  const entries: CartItem[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ ...products.find((p) => p.id === id)!, qty }));

  const totalCases = entries.reduce((s, e) => s + e.qty, 0);
  const code = useMemo(() => Math.floor(9000000 + Math.random() * 900000).toString(), []);

  return (
    <div className={styles.wrap}>
      <div className={styles.bodyScroll}>
        <div className={styles.checkCircle}>
          <svg viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h2>បានរក្សាទុកការកម្មង់</h2>
        <p className={styles.sub}>លេខកម្មង់ <span>{code}</span></p>

        <div className={styles.slip}>
          <div className={styles.slipRow}>
            <span>ហាង / ដេប៉ូ</span>
            <b>{outlet?.name || '—'}</b>
          </div>
          <div className={styles.slipRow}>
            <span>កាលបរិច្ឆេទ</span>
            <b>ថ្ងៃទី 21 សីហា 2026, 10:24</b>
          </div>
          <hr />
          {entries.map((e) => (
            <div key={e.id} className={styles.slipItem}>
              <span>{e.name}</span>
              <span>x{e.qty}</span>
            </div>
          ))}
          <div className={styles.grand}>
            <span>ចំនួនកេសសរុប</span>
            <span>{totalCases}</span>
          </div>
        </div>

        <div className={styles.tgPreview}>
          <div className={styles.tgLabel}>
            <svg viewBox="0 0 24 24">
              <path d="M22 2 11 13" />
              <path d="M22 2 15 22 11 13 2 9 22 2Z" />
            </svg>
            លទ្ធផលបង្ហាញនៅក្នុងក្រុម Telegram
          </div>
          <div className={styles.tgBubble}>
            <b>KDL_bot</b><br />
            បានរក្សាទុកការកម្មង់, {outlet?.name || '—'} ({code})
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <button className={styles.doneBtn} onClick={onNewOrder}>ចាប់ផ្តើមការកម្មង់ថ្មី</button>
      </div>
    </div>
  );
}
