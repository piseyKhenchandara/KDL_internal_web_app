'use client';

import { useState } from 'react';
import { Product } from '@/lib/types';
import TopBar from './ui/TopBar';
import IconButton from './ui/IconButton';
import SearchBox from './ui/SearchBox';
import ProductCard from './ui/ProductCard';
import styles from './DepotScreen.module.css';

interface DepotScreenProps {
  products: Product[];
  cart: Record<string, number>;
  onQtyChange: (id: string, qty: number) => void;
  onConfirm: () => void;
  onOpenAccount: () => void;
  depotName?: string;
}

const CAT_LABELS: Record<string, string> = {
  water: 'ទឹក',
  beer: 'ស្រាបៀរ',
  bev: 'ភេសជ្ជៈ',
};

const CAT_ORDER = ['water', 'beer', 'bev'];

export default function DepotScreen({
  products, cart, onQtyChange, onConfirm, onOpenAccount, depotName,
}: DepotScreenProps) {
  const [search, setSearch] = useState('');

  const totalItems = Object.values(cart).filter((q) => q > 0).length;
  const totalCases = Object.values(cart).reduce((s, q) => s + q, 0);
  const totalPrice = Object.entries(cart).reduce((s, [id, q]) => {
    const p = products.find((x) => x.id === id);
    return s + (p ? p.price * q : 0);
  }, 0);

  const filtered = products.filter(
    (p) => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.meta.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = CAT_ORDER.map((cat) => ({
    cat,
    label: CAT_LABELS[cat],
    items: filtered.filter((p) => p.cat === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className={styles.wrapper}>
      <TopBar>
        <img src="/image.png" alt="KDL" className={styles.logo} />
        <div className={styles.titleArea}>
          <h1>សួស្តី {depotName || 'ដេប៉ូ'}</h1>
        </div>
        <div className={styles.profilePic} onClick={onOpenAccount}>
          <img src="/sale.png" alt="Depot" />
        </div>
      </TopBar>

      <div className={styles.bodyScroll}>
        <SearchBox value={search} onChange={setSearch} placeholder="ស្វែងរកទំនិញ..." />
        {grouped.map((group) => (
          <div key={group.cat} className={styles.group}>
            {group.items.map((p) => (
              <ProductCard key={p.id} product={p} qty={cart[p.id] || 0} onQtyChange={(q) => onQtyChange(p.id, q)} />
            ))}
          </div>
        ))}
      </div>

      <button
        className={styles.cartBtn}
        style={{ opacity: totalCases ? 1 : 0.45, pointerEvents: totalCases ? 'auto' : 'none' }}
        onClick={onConfirm}
      >
        <img src="/shoppingcard.png" alt="Cart" className={styles.cartIcon} />
        <span className={styles.cartBadge}>{totalCases} កេស</span>
      </button>
    </div>
  );
}
