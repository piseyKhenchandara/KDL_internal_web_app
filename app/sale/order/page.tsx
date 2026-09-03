'use client';

import { useRouter } from 'next/navigation';
import { useState, useMemo, useEffect, useRef } from 'react';
import { Outlet } from '@/lib/types';
import { OUTLET_DATA } from '@/lib/outletData';
import { useDistrict } from '@/lib/DistrictContext';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';
import { getPromotionByProductId, PromoTier } from '@/lib/promotions';
import TopBar from '@/components/ui/TopBar';
import IconButton from '@/components/ui/IconButton';
import SearchBox from '@/components/ui/SearchBox';
import ProductCard from '@/components/ui/ProductCard';
import OutletRow from '@/components/ui/OutletRow';
import PromoSheet from '@/components/ui/PromoSheet';
import styles from '@/components/OrderScreen.module.css';

const ORDER_CYCLE: Record<string, { lastOrder: string; cycleDays: number }> = {
  '9155008': { lastOrder: '01/08/2026', cycleDays: 14 },
  '9133723': { lastOrder: '10/08/2026', cycleDays: 14 },
  '9092381': { lastOrder: '18/08/2026', cycleDays: 14 },
  '9153406': { lastOrder: '05/08/2026', cycleDays: 14 },
  '9009724': { lastOrder: '20/07/2026', cycleDays: 14 },
  '9155468': { lastOrder: '15/08/2026', cycleDays: 14 },
};

function daysSince(dateStr: string): number {
  const parts = dateStr.split('/');
  const date = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
  return Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
}

export default function SaleOrderPage() {
  const router = useRouter();
  const { selectedOutlet, setSelectedOutlet, outlets, cart, freeItems, handleQtyChange, handleFreeQtyChange, orders } = useApp();

  // Track which order statuses we've already "seen" — count unseen non-pending
  const seenRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    orders.forEach(o => {
      if (o.status !== 'pending') seenRef.current.add(o.id);
    });
  }, [orders]);
  const notificationCount = orders.filter(o => o.status !== 'pending' && !seenRef.current.has(o.id)).length;
  const [search, setSearch] = useState('');
  const [showOutletPicker, setShowOutletPicker] = useState(false);
  const [outletSearch, setOutletSearch] = useState('');
  const [promoProductId, setPromoProductId] = useState<string | null>(null);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const { district } = useDistrict();

  // Detect keyboard open/close
  useEffect(() => {
    const handleFocus = () => setIsKeyboardOpen(true);
    const handleBlur = () => setIsKeyboardOpen(false);

    document.addEventListener('focusin', (e) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') {
        handleFocus();
      }
    });
    document.addEventListener('focusout', (e) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') {
        handleBlur();
      }
    });

    return () => {
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('focusout', handleBlur);
    };
  }, []);

  const filtered = PRODUCTS.filter(
    (p) => p.cat !== 'ringpull' && (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.meta.toLowerCase().includes(search.toLowerCase()))
  );

  const totalItems = Object.values(cart).filter((q) => q > 0).length;
  const regularCases = Object.entries(cart).reduce((s, [id, q]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return s + (p && p.cat !== 'ringpull' ? q : 0);
  }, 0);
  const ringpullCount = Object.entries(cart).reduce((s, [id, q]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return s + (p && p.cat === 'ringpull' ? q : 0);
  }, 0);

  const sortedOutlets = useMemo(() => {
    const filteredOutlets = outlets.filter((o) => {
      const matchesSearch = !outletSearch || o.name.includes(outletSearch) || o.code.includes(outletSearch);
      const matchesDistrict = !district || o.area === district;
      return matchesSearch && matchesDistrict;
    });
    return [...filteredOutlets].sort((a, b) => {
      const aInfo = ORDER_CYCLE[a.code];
      const bInfo = ORDER_CYCLE[b.code];
      const aDays = aInfo ? daysSince(aInfo.lastOrder) : 0;
      const bDays = bInfo ? daysSince(bInfo.lastOrder) : 0;
      const aOverdue = aInfo ? aDays - aInfo.cycleDays : 0;
      const bOverdue = bInfo ? bDays - bInfo.cycleDays : 0;
      if (aOverdue > 0 && bOverdue > 0) return bOverdue - aOverdue;
      if (aOverdue > 0) return -1;
      if (bOverdue > 0) return 1;
      return aDays - bDays;
    });
  }, [outlets, outletSearch, district]);

  const activePromo = promoProductId ? getPromotionByProductId(promoProductId) : null;
  const activePromoProduct = promoProductId ? PRODUCTS.find((p) => p.id === promoProductId) : null;

  function handleSelectTier(tier: PromoTier) {
    if (promoProductId) {
      handleQtyChange(promoProductId, tier.base_qty);
      handleFreeQtyChange(promoProductId, tier.free_qty);
    }
    setPromoProductId(null);
  }

  function handleChangeOutlet(o: Outlet) {
    setSelectedOutlet(o);
    setShowOutletPicker(false);
    setOutletSearch('');
  }

  return (
    <div className={styles.wrapper}>
      <TopBar style={{ alignItems: 'center' }}>
        <IconButton onClick={() => router.push('/sale/outlets')}>
          <svg viewBox="0 0 24 24">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </IconButton>
        <div className={styles.titleArea}>
          <div className={styles.outletName}>{selectedOutlet?.name || '—'}</div>
          <div className={styles.outletMeta}>{selectedOutlet ? `${selectedOutlet.area} • ${selectedOutlet.code}` : ''}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
         
          <button className={styles.changeBtn} onClick={() => setShowOutletPicker(true)}>ប្តូរហាង</button>
        </div>
      </TopBar>

      <div className={styles.tabSwitch}>
        <button className={`${styles.tabBtn} ${styles.tabActive}`}>
          <img src="/ringpulll_tab.png" alt="កម្មង់" className={styles.tabIcon} />
          កម្មង់
          {regularCases > 0 && <span className={styles.tabBadge}>{regularCases}</span>}
        </button>
        <button
          className={styles.tabBtn}
          onClick={() => router.push('/sale/ringpull')}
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
          onClick={() => router.push('/sale/review')}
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

      {showOutletPicker && (
        <div className={styles.outletPicker}>
          <TopBar>
            <IconButton onClick={() => setShowOutletPicker(false)}>
              <svg viewBox="0 0 24 24">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </IconButton>
            <div className={styles.outletPickerTitle}>ជ្រើសរើសហាង / ដេប៉ូ</div>
          </TopBar>
          <div className={styles.outletPickerScroll}>
            <SearchBox value={outletSearch} onChange={setOutletSearch} placeholder="វាយឈ្មោះហាង ឬដេប៉ូ..." />
            {sortedOutlets.map((o) => {
              const d = OUTLET_DATA.find((od) => od.code === o.code);
              return (
                <OutletRow
                  key={o.code}
                  outlet={o}
                  onClick={() => handleChangeOutlet(o)}
                  data={d}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
