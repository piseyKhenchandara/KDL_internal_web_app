'use client';

import { useState, useMemo } from 'react';
import { Outlet, Product } from '@/lib/types';
import { OUTLET_DATA } from '@/lib/outletData';
import { useDistrict } from '@/lib/DistrictContext';
import { getPromotionByProductId, PromoTier } from '@/lib/promotions';
import TopBar from './ui/TopBar';
import IconButton from './ui/IconButton';
import SearchBox from './ui/SearchBox';
import ProductCard from './ui/ProductCard';
import OutletRow from './ui/OutletRow';
import PromoSheet from './ui/PromoSheet';
import styles from './OrderScreen.module.css';

interface OrderScreenProps {
  outlet: Outlet | null;
  products: Product[];
  cart: Record<string, number>;
  freeItems: Record<string, number>;
  outlets: Outlet[];
  onQtyChange: (id: string, qty: number) => void;
  onFreeQtyChange: (id: string, freeQty: number) => void;
  onBack: () => void;
  onChangeOutlet: (o: Outlet) => void;
  onGoReview: () => void;
}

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

type TabType = 'product' | 'ringpull';

export default function OrderScreen({
  outlet, products, outlets, cart, freeItems, onQtyChange, onFreeQtyChange, onBack, onChangeOutlet, onGoReview,
}: OrderScreenProps) {
  const [search, setSearch] = useState('');
  const [showOutletPicker, setShowOutletPicker] = useState(false);
  const [outletSearch, setOutletSearch] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('product');
  const [promoProductId, setPromoProductId] = useState<string | null>(null);
  const { district } = useDistrict();

  const filtered = products.filter(
    (p) => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.meta.toLowerCase().includes(search.toLowerCase())
  );

  const regularProducts = filtered.filter((p) => p.cat !== 'ringpull');
  const ringpullProducts = filtered.filter((p) => p.cat === 'ringpull');

  const totalItems = Object.values(cart).filter((q) => q > 0).length;
  const totalCases = Object.values(cart).reduce((s, q) => s + q, 0);
  const regularCases = Object.entries(cart).reduce((s, [id, q]) => {
    const p = products.find((x) => x.id === id);
    return s + (p && p.cat !== 'ringpull' ? q : 0);
  }, 0);
  const ringpullCount = Object.entries(cart).reduce((s, [id, q]) => {
    const p = products.find((x) => x.id === id);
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
        <IconButton onClick={onBack}>
          <svg viewBox="0 0 24 24">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </IconButton>
        <div className={styles.titleArea}>
          <div className={styles.outletName}>{outlet?.name || '—'}</div>
          <div className={styles.outletMeta}>{outlet ? `${outlet.area} • ${outlet.code}` : ''}</div>
        </div>
        <button className={styles.changeBtn} onClick={() => setShowOutletPicker(true)}>ប្តូរហាង</button>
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
        onClick={onGoReview}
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

      {/* Outlet Picker Overlay */}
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
                  onClick={() => { onChangeOutlet(o); setShowOutletPicker(false); setOutletSearch(''); }}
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
