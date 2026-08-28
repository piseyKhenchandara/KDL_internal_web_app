'use client';

import { useState } from 'react';
import { Product } from '@/lib/types';
import { getPromotionByProductId, PromoTier } from '@/lib/promotions';
import TopBar from './ui/TopBar';
import IconButton from './ui/IconButton';
import SearchBox from './ui/SearchBox';
import ProductCard from './ui/ProductCard';
import PromoSheet from './ui/PromoSheet';
import styles from './DepotScreen.module.css';

interface DepotScreenProps {
  products: Product[];
  cart: Record<string, number>;
  freeItems: Record<string, number>;
  onQtyChange: (id: string, qty: number) => void;
  onFreeQtyChange: (id: string, freeQty: number) => void;
  onConfirm: () => void;
  onOpenAccount: () => void;
  depotName?: string;
}

type TabType = 'product' | 'ringpull';

export default function DepotScreen({
  products, cart, freeItems, onQtyChange, onFreeQtyChange, onConfirm, onOpenAccount, depotName,
}: DepotScreenProps) {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('product');
  const [promoProductId, setPromoProductId] = useState<string | null>(null);

  const filtered = products.filter(
    (p) => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.meta.toLowerCase().includes(search.toLowerCase())
  );

  const regularProducts = filtered.filter((p) => p.cat !== 'ringpull');
  const ringpullProducts = filtered.filter((p) => p.cat === 'ringpull');

  const totalItems = Object.values(cart).filter((q) => q > 0).length;
  const regularCases = Object.entries(cart).reduce((s, [id, q]) => {
    const p = products.find((x) => x.id === id);
    return s + (p && p.cat !== 'ringpull' ? q : 0);
  }, 0);
  const ringpullCount = Object.entries(cart).reduce((s, [id, q]) => {
    const p = products.find((x) => x.id === id);
    return s + (p && p.cat === 'ringpull' ? q : 0);
  }, 0);

  const activePromo = promoProductId ? getPromotionByProductId(promoProductId) : null;
  const activePromoProduct = promoProductId ? products.find((p) => p.id === promoProductId) : null;

  function handleSelectTier(tier: PromoTier) {
    if (promoProductId) {
      onQtyChange(promoProductId, tier.base_qty);
      onFreeQtyChange(promoProductId, tier.free_qty);
    }
    setPromoProductId(null);
  }

  function handleOpenPromo(productId: string) {
    setPromoProductId(productId);
  }

  return (
    <div className={styles.wrapper}>
      <TopBar style={{ alignItems: 'center' }}>
        <img src="/image.png" alt="KDL" className={styles.logo} />
        <div className={styles.titleArea}>
          <div className={styles.outletName}>{depotName || 'ដេប៉ូ'}</div>
        </div>
        <div className={styles.profilePic} onClick={onOpenAccount}>
          <img src="/sale.png" alt="Depot" />
        </div>
      </TopBar>

      <div className={styles.tabSwitch}>
        <button
          className={`${styles.tabBtn} ${activeTab === 'product' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('product')}
        >
          <img src="/ringpulll_tab.png" alt="កម្មង់" className={styles.tabIcon} />
          កម្មង់
          {regularCases > 0 && <span className={styles.tabBadge}>{regularCases}</span>}
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === 'ringpull' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('ringpull')}
        >
          <img src="/drink_product_tab.png" alt="ដូរក្រវិល" className={styles.tabIcon} />
          ដូរក្រវិល
          {ringpullCount > 0 && <span className={styles.tabBadge}>{ringpullCount}</span>}
        </button>
      </div>

      <div className={styles.bodyScroll}>
        <SearchBox value={search} onChange={setSearch} placeholder="ស្វែងរកទំនិញ..." />
        {activeTab === 'product' ? (
          <div className={styles.tabContent}>
            {regularProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                qty={cart[p.id] || 0}
                freeQty={freeItems[p.id] || 0}
                onQtyChange={(q) => onQtyChange(p.id, q)}
                onOpenPromo={() => handleOpenPromo(p.id)}
              />
            ))}
          </div>
        ) : (
          <div className={styles.tabContent}>
            {ringpullProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                qty={cart[p.id] || 0}
                freeQty={freeItems[p.id] || 0}
                onQtyChange={(q) => onQtyChange(p.id, q)}
                onOpenPromo={() => handleOpenPromo(p.id)}
              />
            ))}
          </div>
        )}
      </div>

      <button
        className={styles.cartBtn}
        style={{ opacity: totalItems ? 1 : 0.45, pointerEvents: totalItems ? 'auto' : 'none' }}
        onClick={onConfirm}
      >
        <img src="/shoppingcard.png" alt="Cart" className={styles.cartIcon} />
        <span className={styles.cartBadge}>{regularCases}​កេស{ringpullCount > 0 && ` + ${ringpullCount} កង់`}</span>
      </button>

      {/* Promo Sheet */}
      <PromoSheet
        promotion={activePromo || null}
        productImage={activePromoProduct?.img}
        onClose={() => setPromoProductId(null)}
        onSelectTier={handleSelectTier}
      />
    </div>
  );
}
