'use client';

import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';
import { useMemo, useState } from 'react';
import { useDistrict, KANDAL_DISTRICTS } from '@/lib/DistrictContext';
import { getAdminStats } from '@/lib/Adminstats';
import BarRow from '@/components/Barrow';
import DonutChart from '@/components/Donutchart';
import chartStyles from '@/components/Charts.module.css';
import AdminDistricts from '@/components/AdminDistricts';
import AdminSales from '@/components/AdminSales';
import AdminProducts from '@/components/AdminProducts';
import AdminPromotions from '@/components/AdminPromotions';
import styles from './dashboard.module.css';

type ActiveTab = 'districts' | 'sales' | 'products' | 'promotions';

const CAT_LABEL: Record<string, string> = {
  water: 'ទឹក',
  beer: 'ស្រា',
  bev: 'ភេសជ្ជៈ',
  ringpull: 'ក្រវិល',
};

const CAT_COLOR: Record<string, string> = {
  water: '#2F86EB',
  beer: '#F5A623',
  bev: '#2F9E5C',
  ringpull: '#8B5CF6',
};

const STATUS_COLOR = {
  late: '#E5484D',
  dueSoon: '#F5A623',
  onTrack: '#2F9E5C',
};

const TABS: { key: ActiveTab; label: string; icon: 'district' | 'sales' | 'product' | 'promo' }[] = [
  { key: 'districts', label: 'ស្រុក', icon: 'district' },
  { key: 'sales', label: 'អ្នកលក់', icon: 'sales' },
  { key: 'products', label: 'ផលិតផល', icon: 'product' },
  { key: 'promotions', label: 'ប្រូម៉ូសិន', icon: 'promo' },
];

function TabIcon({ type }: { type: (typeof TABS)[number]['icon'] }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (type) {
    case 'district':
      return (
        <svg {...common}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'sales':
      return (
        <svg {...common}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case 'product':
      return (
        <svg {...common}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'promo':
      return (
        <svg {...common}>
          <path d="M20 12v10H4V12" />
          <path d="M2 7h20v5H2z" />
          <path d="M12 22V7" />
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
      );
  }
}

export default function AdminDashboard() {
  const router = useRouter();
  const { outlets } = useApp();
  const { district, setDistrict } = useDistrict();
  const [showTabs, setShowTabs] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('districts');

  const filteredOutlets = useMemo(
    () => (district ? outlets.filter((o) => o.district === district) : outlets),
    [outlets, district]
  );

  const stats = useMemo(() => getAdminStats(filteredOutlets, PRODUCTS), [filteredOutlets]);

  const productRows = useMemo(
    () => [...stats.productsSoldToday].sort((a, b) => b.qty - a.qty),
    [stats.productsSoldToday]
  );
  const maxQty = Math.max(1, ...productRows.map((p) => p.qty));

  const handleManageClick = () => {
    if (!showTabs) {
      setShowTabs(true);
      setActiveTab('districts');
    } else {
      setShowTabs(false);
    }
  };

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
  };

  return (
    <div className={styles.wrapper}>
      {/* Single Header */}
      <div className={styles.header}>
        <button
          className={styles.backBtn}
          onClick={() => showTabs ? setShowTabs(false) : router.push('/')}
          aria-label="ត្រឡប់"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <h1 className={styles.title}>ផ្ទាំងគ្រប់គ្រង</h1>
        <button
          className={`${styles.manageBtn} ${showTabs ? styles.manageBtnActive : ''}`}
          onClick={handleManageClick}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
          </svg>
          <span className={styles.manageBtnText}>គ្រប់គ្រងកម្មវិធី</span>
        </button>
      </div>

      {/* Horizontal Tab Bar (shown when manage button is clicked) */}
      {showTabs && (
        <div className={styles.tabBar}>
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
              onClick={() => handleTabClick(tab.key)}
            >
              <TabIcon type={tab.icon} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Content Area */}
      <div className={styles.content}>
        {!showTabs && (
          <>
            {/* District Filter */}
            <div className={chartStyles.districtFilterRow}>
              <select
                className={chartStyles.districtSelect}
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                aria-label="ជ្រើសរើសស្រុក"
              >
                <option value="">ស្រុកទាំងអស់ (ខេត្តកណ្ដាល)</option>
                {KANDAL_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Outlet Status */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                ស្ថានភាពហាងទាំងអស់{district && ` — ${district}`}
              </h2>
              <DonutChart
                centerLabel="ហាងសរុប"
                centerValue={stats.totalOutlets}
                segments={[
                  { label: 'យឺត', value: stats.lateCount, color: STATUS_COLOR.late },
                  { label: 'ជិតដល់ថ្ងៃ', value: stats.dueSoonCount, color: STATUS_COLOR.dueSoon },
                  { label: 'ត្រូវពេល', value: stats.onTrackCount, color: STATUS_COLOR.onTrack },
                ]}
              />
            </section>

            {/* Products Sold Today */}
            <section className={styles.section}>
              <div className={styles.sectionHeaderRow}>
                <h2 className={styles.sectionTitle}>លក់បានថ្ងៃនេះ</h2>
                <span className={styles.totalCasesBadge}>{stats.totalCasesToday} កេស</span>
              </div>
              {productRows.every((p) => p.qty === 0) ? (
                <div className={styles.emptyState}>មិនទាន់មានការកម្ម៉ង់ថ្ងៃនេះទេ</div>
              ) : (
                <div className={chartStyles.barChart}>
                  {productRows.map((p) => (
                    <BarRow
                      key={p.id}
                      label={p.name}
                      sublabel={CAT_LABEL[p.cat]}
                      value={p.qty}
                      max={maxQty}
                      displayValue={`${p.qty} កេស`}
                      color={CAT_COLOR[p.cat]}
                      isEmpty={p.qty === 0}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {showTabs && activeTab === 'districts' && <AdminDistricts />}
        {showTabs && activeTab === 'sales' && <AdminSales />}
        {showTabs && activeTab === 'products' && <AdminProducts />}
        {showTabs && activeTab === 'promotions' && <AdminPromotions />}
      </div>
    </div>
  );
}
