'use client';

import { Product } from '@/lib/types';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  qty: number;
  onQtyChange: (val: number) => void;
}

export default function ProductCard({ product, qty, onQtyChange }: ProductCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.imgwrap}>
        <img src={product.img} alt="" />
      </div>
      <div className={styles.pinfo}>
        <div className={styles.pname}>{product.name}</div>
        <div className={styles.stepper}>
          <div className={styles.qtyWrap}>
            <input
              className={styles.qtyInput}
              type="number"
              min="1"
              value={qty || ''}
              placeholder="បំពេញចំនួន"
              onChange={(e) => {
                const n = Math.max(0, Math.floor(Number(e.target.value)) || 0);
                onQtyChange(n);
              }}
            />
            <span className={styles.qtyUnit}>កេស</span>
          </div>
        </div>
      </div>
    </div>
  );
}
