'use client';

import { useEffect, useMemo } from 'react';
import { Outlet, Product, CartItem } from '@/lib/types';
import styles from './ConfirmScreen.module.css';

interface ConfirmScreenProps {
  outlet: Outlet | null;
  cart: Record<string, number>;
  freeItems: Record<string, number>;
  products: Product[];
  role?: string;
  onNewOrder: () => void;
}

export default function ConfirmScreen({ outlet, cart, freeItems, products, role, onNewOrder }: ConfirmScreenProps) {
  const entries: CartItem[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ ...products.find((p) => p.id === id)!, qty, freeQty: freeItems[id] || 0 }));

  const regularEntries = entries.filter((e) => e.cat !== 'ringpull');
  const ringpullEntries = entries.filter((e) => e.cat === 'ringpull');

  const regularCases = regularEntries.reduce((s, e) => s + e.qty, 0);
  const ringpullCount = ringpullEntries.reduce((s, e) => s + e.qty, 0);
  const code = useMemo(() => Math.floor(9000000 + Math.random() * 900000).toString(), []);

  // Send to Telegram on mount
  useEffect(() => {
    const sendToTelegram = async () => {
      try {
        const res = await fetch('/api/telegram', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            outletName: outlet?.name,
            orderCode: code,
            regularItems: regularEntries.map((e) => ({ name: e.name, qty: e.qty, freeQty: e.freeQty })),
            ringpullItems: ringpullEntries.map((e) => ({ name: e.name, qty: e.qty })),
            totalCases: regularCases,
            totalRingpull: ringpullCount,
            role: role || 'sale',
          }),
        });
        const data = await res.json();
        console.log('Telegram response:', data);
      } catch (error) {
        console.error('Failed to send Telegram message:', error);
      }
    };

    sendToTelegram();
  }, []);

  // Build Telegram-style preview
  const tgLines = ['បានរក្សាទុកការកម្មង់, ' + (outlet?.name || '—') + ' (' + code + ')'];
  if (regularEntries.length > 0) {
    tgLines.push('', 'Order');
    regularEntries.forEach((e) => tgLines.push(e.name + ' ORD. ' + e.qty + (e.freeQty ? ` +${e.freeQty} ថែម` : '')));
  }
  if (ringpullEntries.length > 0) {
    tgLines.push('', 'RP');
    ringpullEntries.forEach((e) => tgLines.push(e.name + '. ' + e.qty));
  }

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
          {regularEntries.length > 0 && (
            <>
              <div className={styles.slipSectionLabel}>ការកម្មង់ធម្មតា</div>
              {regularEntries.map((e) => (
                <div key={e.id} className={styles.slipItem}>
                  <span>{e.name}{e.freeQty ? ` (+${e.freeQty} ថែម)` : ''}</span>
                  <span>x{e.qty}</span>
                </div>
              ))}
            </>
          )}
          {ringpullEntries.length > 0 && (
            <>
              <div className={styles.slipSectionLabelRingpull}>ដូរក្រវិល</div>
              {ringpullEntries.map((e) => (
                <div key={e.id} className={styles.slipItem}>
                  <span>{e.name}</span>
                  <span>x{e.qty}</span>
                </div>
              ))}
            </>
          )}
          <div className={styles.grand}>
            <span>ចំនួនសរុប</span>
            <span>{regularCases} កេស${ringpullCount > 0 && ` + ${ringpullCount} កង់`}</span>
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
            {tgLines.map((line, i) => (
              <span key={i}>{line}<br /></span>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <button className={styles.doneBtn} onClick={onNewOrder}>ចាប់ផ្តើមការកម្មង់ថ្មី</button>
      </div>
    </div>
  );
}
