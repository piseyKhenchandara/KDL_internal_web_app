'use client';

import { useState, useRef, useEffect } from 'react';
import { Product } from '@/lib/types';
import { getPromotionByProductId } from '@/lib/promotions';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  qty: number;
  freeQty?: number;
  onQtyChange: (val: number) => void;
  onOpenPromo?: () => void;
}

export default function ProductCard({ product, qty, freeQty, onQtyChange, onOpenPromo }: ProductCardProps) {
  const promotion = getPromotionByProductId(product.id);
  const hasPromo = promotion && promotion.promo_tiers.length > 0;
  const isFilled = qty > 0;
  const [isEditing, setIsEditing] = useState(false);
  const [localValue, setLocalValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  function startEditing() {
    setLocalValue(qty.toString());
    setIsEditing(true);
  }

  function commitValue() {
    const n = Math.max(0, Math.floor(Number(localValue)) || 0);
    onQtyChange(n);
    setIsEditing(false);
  }

  function handleBlur() {
    commitValue();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      commitValue();
    }
  }

  function handleFocus() {
    if (!isFilled) {
      setIsEditing(true);
      setLocalValue('');
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setLocalValue(e.target.value);
  }

  const showDisplay = isFilled && !isEditing;
  const inputValue = isEditing ? localValue : (isFilled ? qty.toString() : '');

  return (
    <div className={`${styles.card} ${isFilled ? styles.filled : ''}`}>
      <div className={styles.imgwrap}>
        <img src={product.img} alt="" />
      </div>
      <div className={styles.pinfo}>
        <div className={styles.pname}>{product.name}</div>
        <div className={styles.stepper}>
          <div className={styles.qtyWrap}>
            {showDisplay ? (
              <div
                className={styles.promoField}
                onClick={startEditing}
              >
                <span className={styles.promoQty}>
                  {qty}{freeQty ? ` + ${freeQty}` : ''}
                </span>
              </div>
            ) : (
              <input
                ref={inputRef}
                className={styles.qtyInput}
                type="number"
                min="0"
                value={inputValue}
                placeholder="បំពេញចំនួន"
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
              />
            )}
            <span className={styles.qtyUnit}>កេស</span>
          </div>
        </div>
      </div>
      {hasPromo && (
        <button className={styles.promoBadge} onClick={onOpenPromo}>
          ប្រម៉ូសិន
        </button>
      )}
    </div>
  );
}
