'use client';

import { Outlet, Product, CartItem } from '@/lib/types';
import TopBar from './ui/TopBar';
import IconButton from './ui/IconButton';
import styles from './ReviewScreen.module.css';

interface ReviewScreenProps {
  outlet: Outlet | null;
  cart: Record<string, number>;
  products: Product[];
  onBack: () => void;
  onConfirm: () => void;
  source?: 'sale' | 'depot';
}

export default function ReviewScreen({ outlet, cart, products, onBack, onConfirm, source = 'sale' }: ReviewScreenProps) {
  const entries: CartItem[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ ...products.find((p) => p.id === id)!, qty }));

  const totalCases = entries.reduce((s, e) => s + e.qty, 0);
  const totalPrice = entries.reduce((s, e) => s + e.price * e.qty, 0);
  const isDepot = source === 'depot';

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
          <h1>ពិនិត្យការកម្មង់</h1>
          
        </div>
      </TopBar>

      <div className={styles.bodyScroll}>
        <div className={styles.sectionLabel}>
          {isDepot ? 'ដេប៉ូ' : (outlet?.name || '—')} • {isDepot ? '' : `${outlet?.area} • `}{entries.length} មុខទំនិញ
        </div>

        {entries.map((e) => (
          <div key={e.id} className={styles.reviewItem}>
            <div className={styles.imgWrap}>
              <img src={e.img} alt="" />
            </div>
            <div className={styles.info}>
              <div className={styles.name}>{e.name}</div>
              <div className={styles.meta}>{e.meta} · ${e.price.toFixed(2)}</div>
            </div>
            <div className={styles.qtyBadge}>{e.qty} កេស</div>
          </div>
        ))}

        <div className={styles.summaryCard}>
          <div className={styles.summaryRow}>
            <span>ចំនួនកេសសរុប</span>
            <span>{totalCases} កេស</span>
          </div>
        </div>

        <button className={styles.confirmBtn} onClick={onConfirm}>បញ្ជាក់ការកម្មង់</button>
        <div className={styles.backLink} onClick={onBack}>ត្រឡប់ទៅជ្រើសរើសទំនិញទៀត</div>
      </div>
    </>
  );
}
