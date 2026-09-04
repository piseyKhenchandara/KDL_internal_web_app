'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';
import { getPromotionByProductId, PromoTier } from '@/lib/promotions';
import TopBar from '@/components/ui/TopBar';
import SearchBox from '@/components/ui/SearchBox';
import ProductCard from '@/components/ui/ProductCard';
import PromoSheet from '@/components/ui/PromoSheet';
import styles from '@/components/DepotScreen.module.css';

export default function DepotOrderPage() {
  const router = useRouter();
  const { cart, freeItems, handleQtyChange, handleFreeQtyChange } = useApp();
  const [search, setSearch] = useState('');
  const [promoProductId, setPromoProductId] = useState<string | null>(null);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  // Detect keyboard open/close
  useEffect(() => {
    const handleFocusIn = (e: FocusEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') {
        setIsKeyboardOpen(true);
      }
    };
    const handleFocusOut = (e: FocusEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') {
        setIsKeyboardOpen(false);
      }
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);

    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  const filtered = PRODUCTS.filter(
    (p) => p.cat !== 'ringpull' && (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.meta.toLowerCase().includes(search.toLowerCase()))
  );

  const regularCases = Object.entries(cart).reduce((s, [id, q]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return s + (p && p.cat !== 'ringpull' ? q : 0);
  }, 0);
  const ringpullCount = Object.entries(cart).reduce((s, [id, q]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return s + (p && p.cat === 'ringpull' ? q : 0);
  }, 0);
  const totalItems = Object.values(cart).filter((q) => q > 0).length;

  const activePromo = promoProductId ? getPromotionByProductId(promoProductId) : null;
  const activePromoProduct = promoProductId ? PRODUCTS.find((p) => p.id === promoProductId) : null;

  function handleSelectTier(tier: PromoTier) {
    if (promoProductId) {
      handleQtyChange(promoProductId, tier.base_qty);
      handleFreeQtyChange(promoProductId, tier.free_qty);
    }
    setPromoProductId(null);
  }

  return (
    <div className={styles.wrapper}>
      <TopBar style={{ alignItems: 'center' }}>
        <img src="/image.png" alt="KDL" className={styles.logo} />
        <div className={styles.titleArea}>
          <div className={styles.outletName}>សួស្តី ខាណាក់7777</div>
          <div className={styles.outletMeta}>ដេប៉ូឆ្នើម</div>
        </div>
        <div className={styles.profilePic} onClick={() => router.push('/depot/account')}>
          <img src="/depot_profile.webp" alt="Depot" />
        </div>
      </TopBar>

      <div className={styles.tabSwitch}>
        <button className={`${styles.tabBtn} ${styles.tabActive}`}>
          <img src="/ringpull_tab.png" alt="កម្មង់" className={styles.tabIcon} />
          កម្មង់
          {regularCases > 0 && <span className={styles.tabBadge}>{regularCases}</span>}
        </button>
        <button
          className={styles.tabBtn}
          onClick={() => router.push('/depot/ringpull')}
        >
          <img src="/drink_product_tab.png" alt="ដូរក្រវិល" className={styles.tabIcon} />
          ដូរក្រវិល
          {ringpullCount > 0 && <span className={styles.tabBadge}>{ringpullCount}</span>}
        </button>
      </div>

      <div className={styles.bodyScroll}>
        <SearchBox value={search} onChange={setSearch} placeholder="ស្វែងរកទំនិញ..." />
        <div className={styles.tabContent}>
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              qty={cart[p.id] || 0}
              freeQty={freeItems[p.id] || 0}
              onQtyChange={(q) => handleQtyChange(p.id, q)}
              onOpenPromo={() => setPromoProductId(p.id)}
            />
          ))}
        </div>
      </div>

      {!isKeyboardOpen && (
        <button
          className={styles.cartBtn}
          style={{ opacity: totalItems ? 1 : 0.45, pointerEvents: totalItems ? 'auto' : 'none' }}
          onClick={() => router.push('/depot/review')}
        >
          <img src="/shoppingcard.png" alt="Cart" className={styles.cartIcon} />
          <span className={styles.cartBadge}>{regularCases}កេស{ringpullCount > 0 && ` + ${ringpullCount} កង់`}</span>
        </button>
      )}

      <PromoSheet
        promotion={activePromo || null}
        productImage={activePromoProduct?.img}
        onClose={() => setPromoProductId(null)}
        onSelectTier={handleSelectTier}
      />
    </div>
  );
}
