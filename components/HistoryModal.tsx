'use client';

import { useState, useMemo } from 'react';
import { Outlet } from '@/lib/types';
import { OUTLET_DATA } from '@/lib/outletData';
import TopBar from './ui/TopBar';
import IconButton from './ui/IconButton';
import styles from './HistoryModal.module.css';

interface HistoryModalProps {
  outlet: Outlet;
  onClose: () => void;
}

const ALL_PRODUCTS = [
  'ទឹកកាំបូឌា ១៥០០',
  'ទឹកកាំបូឌា ៥០០',
  'ស្រាបៀរកាំបូឌា',
  'កាំបូឌា ឡាយស៍',
  'កាំបូឌា ខ្មៅ',
  'អិចប្រេស',
  'អាយស៍ ខូឡា',
  'ទឹកផ្លែឈើស្រស់',
  'ស្រាបៀរខៀវ',
  'ទឹកស្ក្រេបៀរ',
];

const SAMPLE_ORDERS = [
  {
    id: '1024', date: '15/08/2026', status: 'បានបញ្ជាក់',
    products: [
      { name: 'ទឹកកាំបូឌា ១៥០០', qty: 50 },
      { name: 'ស្រាបៀរកាំបូឌា', qty: 40 },
      { name: 'អិចប្រេស', qty: 30 },
    ],
  },
  {
    id: '1018', date: '10/08/2026', status: 'បានបញ្ជាក់',
    products: [
      { name: 'ទឹកកាំបូឌា ៥០០', qty: 100 },
      { name: 'កាំបូឌា ឡាយស៍', qty: 50 },
      { name: 'កាំបូឌា ខ្មៅ', qty: 30 },
      { name: 'អាយស៍ ខូឡា', qty: 40 },
      { name: 'ទឹកកាំបូឌា ១៥០០', qty: 30 },
    ],
  },
  {
    id: '1011', date: '03/08/2026', status: 'បានបញ្ជាក់',
    products: [
      { name: 'ស្រាបៀរកាំបូឌា', qty: 50 },
      { name: 'អិចប្រេស', qty: 30 },
    ],
  },
  {
    id: '1005', date: '28/07/2026', status: 'បានបញ្ជាក់',
    products: [
      { name: 'ទឹកកាំបូឌា ១៥០០', qty: 80 },
      { name: 'កាំបូឌា ខ្មៅ', qty: 40 },
      { name: 'អាយស៍ ខូឡា', qty: 50 },
      { name: 'ទឹកកាំបូឌា ៥០០', qty: 30 },
    ],
  },
];

export default function HistoryModal({ outlet, onClose }: HistoryModalProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const outletData = useMemo(() => {
    return OUTLET_DATA.find((d) => d.code === outlet.code);
  }, [outlet.code]);

  const productStats = useMemo(() => {
    const freq: Record<string, number> = {};
    SAMPLE_ORDERS.forEach((order) => {
      order.products.forEach((p) => {
        freq[p.name] = (freq[p.name] || 0) + p.qty;
      });
    });
    const values = Object.values(freq);
    const maxQty = values.length > 0 ? Math.max(...values) : 1;
    const ordered = Object.entries(freq)
      .map(([name, qty]) => ({ name, qty, pct: (qty / maxQty) * 100 }))
      .sort((a, b) => b.qty - a.qty);
    const neverOrdered = ALL_PRODUCTS.filter((name) => !freq[name]);
    return { ordered, neverOrdered };
  }, []);

  return (
    <div className={styles.overlay}>
      <TopBar>
        <IconButton onClick={onClose}>
          <svg viewBox="0 0 24 24">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </IconButton>
        <div className={styles.title}>
          <h1>ប្រវត្តិការបញ្ជាទិញ</h1>
          <p>{outlet.name}</p>
        </div>
      </TopBar>

      <div className={styles.bodyScroll}>
        {/* Outlet Info Card */}
        {outletData && (
          <div className={styles.infoCard}>
            <div className={styles.infoRow}>
              <span>វដ្តការបញ្ជាទិញ</span>
              <strong>{outletData.cycleDays} ថ្ងៃ</strong>
            </div>
            <div className={styles.infoRow}>
              <span>ការបញ្ជាទិញសរុប</span>
              <strong>{outletData.totalOrders}</strong>
            </div>
            <div className={styles.infoRow}>
              <span>ការបញ្ជាទិញចុងក្រោយ</span>
              <strong>{outletData.lastOrderDate}</strong>
            </div>
            <div className={styles.infoRow}>
              <span>ស្ថានភាព</span>
              <strong className={outletData.status === 'Overdue' ? styles.statusOverdue : styles.statusOnTrack}>
                {outletData.status === 'Overdue' ? 'ហួសកាលកំណត់' : 'នៅតាមការណន្ត'}
              </strong>
            </div>
          </div>
        )}

        {/* Product Frequency Graph */}
        <div className={styles.graphCard}>
          <div className={styles.graphTitle}>ផលិតផលដែលបញ្ជាទិញច្រើន</div>
          <div className={styles.graphBars}>
            {productStats.ordered.map((stat) => (
              <div key={stat.name} className={styles.graphRow}>
                <span className={styles.graphLabel}>{stat.name}</span>
                <div className={styles.graphBarTrack}>
                  <div className={styles.graphBarFill} style={{ width: `${stat.pct}%` }} />
                </div>
                <span className={styles.graphValue}>{stat.qty}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommend Products */}
        {productStats.neverOrdered.length > 0 && (
          <div className={styles.recommendCard}>
            <div className={styles.recommendTitle}>ផលិតផលដែលត្រូវណែនាំ</div>
            <p className={styles.recommendSub}>ផលិតផលទាំងនេះមិនធ្លាប់ត្រូវបានបញ្ជាទិញ​ :</p>
            <div className={styles.recommendTags}>
              {productStats.neverOrdered.map((name) => (
                <span key={name} className={styles.recommendTag}>{name}</span>
              ))}
            </div>
          </div>
        )}

        {/* Order History */}
        <div className={styles.sectionTitle}>ប្រវត្តិការបញ្ជាទិញ</div>
        {SAMPLE_ORDERS.map((order) => {
          const totalCases = order.products.reduce((s, p) => s + p.qty, 0);
          const isExpanded = expandedId === order.id;
          return (
            <div key={order.id} className={styles.orderCard}>
              <div className={styles.orderHeader} onClick={() => setExpandedId(isExpanded ? null : order.id)}>
                <div className={styles.orderLeft}>
                  <span className={styles.orderId}>Order #{order.id}</span>
                  <span className={styles.orderDate}>{order.date}</span>
                </div>
                <div className={styles.orderRight}>
                  <span className={styles.orderStatus}>បានបញ្ជាក់</span>
                  <svg className={`${styles.chevron} ${isExpanded ? styles.chevronUp : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>

              {isExpanded && (
                <div className={styles.productList}>
                  {order.products.map((p, i) => (
                    <div key={i} className={styles.productRow}>
                      <span className={styles.productName}>{p.name}</span>
                      <span className={styles.productQty}>{p.qty} កេស</span>
                    </div>
                  ))}
                  <div className={styles.orderFooter}>
                    <span>{order.products.length} មុខ &middot; {totalCases} កេស</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
