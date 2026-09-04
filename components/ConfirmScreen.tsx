'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';
import { Product } from '@/lib/types';
import styles from './ConfirmScreen.module.css';

interface ConfirmScreenProps {
  outlet?: { name: string; area: string } | null;
  cart: Record<string, number>;
  freeItems: Record<string, number>;
  products: Product[];
  role?: string;
  onNewOrder: () => void;
}

export default function ConfirmScreen({ outlet, cart, freeItems, products, role, onNewOrder }: ConfirmScreenProps) {
  const router = useRouter();
  const { addOrder } = useApp();
  const [orderId, setOrderId] = useState('');
  const createdRef = useRef(false);

  const entries: { id: string; name: string; qty: number; freeQty: number; cat: string }[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const p = products.find((x) => x.id === id);
      return { id, name: p?.name || id, qty, freeQty: freeItems[id] || 0, cat: p?.cat || 'beer' };
    });

  const regularEntries = entries.filter((e) => e.cat !== 'ringpull');
  const ringpullEntries = entries.filter((e) => e.cat === 'ringpull');
  const regularCases = regularEntries.reduce((s, e) => s + e.qty, 0);
  const ringpullCount = ringpullEntries.reduce((s, e) => s + e.qty, 0);

  // Create order on mount — ref guard prevents StrictMode double-fire
  useEffect(() => {
    if (entries.length > 0 && !createdRef.current) {
      createdRef.current = true;
      const createdByName = role === 'depot' ? 'ខាណាក់7777' : 'កែវ កុលយុត';
      const createdByPhone = role === 'depot' ? '+85517600100' : '+85512345678';
      const newOrder = addOrder({
        outletName: outlet?.name || (role === 'depot' ? 'ដេប៉ូឆ្នើម' : '—'),
        outletArea: outlet?.area || '—',
        items: regularEntries.map((e) => ({ name: e.name, qty: e.qty, freeQty: e.freeQty })),
        totalCases: regularCases,
        totalRingpull: ringpullCount,
        createdByRole: role || 'sale',
        createdByName,
        createdByPhone,
      });
      setOrderId(newOrder.id);
    }
  }, []);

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
        {orderId && <p className={styles.orderId}>លេខកម្មង់: {orderId}</p>}
        <button
          className={styles.newOrderBtn}
          onClick={onNewOrder}
        >
          ចាប់ផ្តើមការកម្មង់ថ្មី
        </button>
      </div>
    </div>
  );
}
