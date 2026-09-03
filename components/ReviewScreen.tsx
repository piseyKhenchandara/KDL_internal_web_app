'use client';

import { useState } from 'react';
import { Outlet, Product, CartItem } from '@/lib/types';
import TopBar from './ui/TopBar';
import IconButton from './ui/IconButton';
import QtyInput from './ui/QtyInput';
import styles from './ReviewScreen.module.css';

interface ReviewScreenProps {
  outlet: Outlet | null;
  cart: Record<string, number>;
  freeItems: Record<string, number>;
  products: Product[];
  onBack: () => void;
  onConfirm: (note?: string) => void;
  onQtyChange?: (id: string, qty: number) => void;
  source?: 'sale' | 'depot';
}

export default function ReviewScreen({ outlet, cart, freeItems, products, onBack, onConfirm, onQtyChange, source = 'sale' }: ReviewScreenProps) {
  const [note, setNote] = useState('');
  const entries: CartItem[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ ...products.find((p) => p.id === id)!, qty, freeQty: freeItems[id] || 0 }));

  const regularEntries = entries.filter((e) => e.cat !== 'ringpull');
  const ringpullEntries = entries.filter((e) => e.cat === 'ringpull');

  const regularCases = regularEntries.reduce((s, e) => s + e.qty, 0);
  const ringpullCount = ringpullEntries.reduce((s, e) => s + e.qty, 0);
  const totalCases = regularCases + ringpullCount;
  const totalPrice = regularEntries.reduce((s, e) => s + e.price * e.qty, 0);

  return (
    <div className={styles.wrapper}>
      <TopBar>
        <IconButton onClick={onBack}>
          <svg viewBox="0 0 24 24">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </IconButton>
        <div className={styles.titles}>
          <h1>ពិនិត្យការកម្មង់</h1>
        </div>
      </TopBar>

      <div className={styles.bodyScroll}>
       

        {regularEntries.map((e) => (
          <div key={e.id} className={styles.reviewItem}>
            <div className={styles.imgWrap}>
              <img src={e.img} alt="" />
            </div>
            <div className={styles.info}>
              <div className={styles.name}>{e.name}</div>
              <div className={styles.meta}>{e.meta} · ${e.price.toFixed(2)}</div>
              {e.freeQty > 0 && (
                <div className={styles.freeLabel}>+{e.freeQty} ថែម</div>
              )}
            </div>
            <div className={styles.rightSection}>
              <div className={styles.qtyWrap}>
                <QtyInput
                  value={e.qty}
                  onChange={(qty) => onQtyChange?.(e.id, qty)}
                />
                <span className={styles.qtyUnit}>កេស</span>
              </div>
              <button
                className={styles.deleteBtn}
                onClick={() => onQtyChange?.(e.id, 0)}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>
          </div>
        ))}

        {ringpullEntries.map((e) => (
          <div key={e.id} className={styles.reviewItem}>
            <div className={styles.imgWrap}>
              <img src={e.img} alt="" />
            </div>
            <div className={styles.info}>
              <div className={styles.name}>{e.name}</div>
              <div className={styles.meta}>{e.meta}</div>
              {e.freeQty > 0 && (
                <div className={styles.freeLabel}>+{e.freeQty} ថែម</div>
              )}
            </div>
            <div className={styles.rightSection}>
              <div className={styles.qtyWrap}>
                <QtyInput
                  value={e.qty}
                  onChange={(qty) => onQtyChange?.(e.id, qty)}
                />
                <span className={styles.qtyUnit}>កេស</span>
              </div>
              <button
                className={styles.deleteBtn}
                onClick={() => onQtyChange?.(e.id, 0)}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>
          </div>
        ))}

        <div className={styles.summaryCard}>
          <div className={styles.summaryRow}>
            <span>ចំនួនកេសសរុប</span>
            <span>{regularCases} កេស{ringpullCount > 0 && ` + ${ringpullCount} កង់`}</span>
          </div>
        </div>

        {source === 'depot' && (
          <div className={styles.noteSection}>
            <label className={styles.noteLabel}>កំណត់ចំណាំ (ឧ. ដឹកជញ្ជូនថ្ងៃទី ៤/៩/២០២៦)</label>
            <input
              type="text"
              className={styles.noteInput}
              placeholder="បញ្ចូលកំណត់ចំណាំ..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        )}

        <button className={styles.confirmBtn} onClick={() => onConfirm(note)}>បញ្ជាក់ការកម្មង់</button>
        <div className={styles.backLink} onClick={onBack}>ត្រឡប់ទៅជ្រើសរើសទំនិញទៀត</div>
      </div>
    </div>
  );
}
