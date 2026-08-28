'use client';

import { ProductPromotion, PromoTier } from '@/lib/promotions';
import styles from './PromoSheet.module.css';

interface PromoSheetProps {
  promotion: ProductPromotion | null;
  productImage?: string;
  onClose: () => void;
  onSelectTier: (tier: PromoTier) => void;
}

export default function PromoSheet({ promotion, productImage, onClose, onSelectTier }: PromoSheetProps) {
  if (!promotion) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.sheet} onClick={(e) => e.stopPropagation()}>
        <div className={styles.handle} />
        <div className={styles.header}>
          <div className={styles.title}>ប្រម៉ូសិន</div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div className={styles.productInfo}>
          {productImage && (
            <img src={productImage} alt={promotion.product_name} className={styles.productImage} />
          )}
          <div className={styles.productName}>{promotion.product_name}</div>
        </div>
        <div className={styles.tierGrid}>
          {promotion.promo_tiers.map((tier, idx) => (
            <button
              key={idx}
              className={styles.tierBtn}
              onClick={() => onSelectTier(tier)}
            >
              {tier.base_qty} + {tier.free_qty}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
