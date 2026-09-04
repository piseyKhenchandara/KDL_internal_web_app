'use client';

import { useMemo, useState } from 'react';
import { Outlet, Product } from '@/lib/types';

import styles from './AdminScreen.module.css';
import chartStyles from './Charts.module.css';
import { getAdminStats } from '@/lib/Adminstats';
import { KANDAL_DISTRICTS, useDistrict } from '@/lib/DistrictContext';
import BarRow from './Barrow';
import DonutChart from './Donutchart';
import { withFullKandalCoverage } from '@/lib/Districtcoverage';
import AdminManage from './AdminManage';


interface AdminScreenProps {
  outlets: Outlet[];
  products: Product[];
  onBack: () => void;
  onOpenAccount?: () => void;
}

const CAT_LABEL: Record<Product['cat'], string> = {
  water: 'ទឹក',
  beer: 'ស្រា',
  bev: 'ភេសជ្ជៈ',
  ringpull: 'ក្រវិល',
};

const CAT_COLOR: Record<Product['cat'], string> = {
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

export default function AdminScreen({ outlets, products, onBack, onOpenAccount }: AdminScreenProps) {
  const { district, setDistrict } = useDistrict();
  const [showManage, setShowManage] = useState(false);

  const filteredOutlets = useMemo(
    () => (district ? outlets.filter((o) => o.district === district) : outlets),
    [outlets, district]
  );

  const stats = useMemo(() => getAdminStats(filteredOutlets, products), [filteredOutlets, products]);

  const districtRows = useMemo(() => {
    const merged = withFullKandalCoverage(stats.byDistrict);
    return [...merged].sort((a, b) => b.late - a.late || b.total - a.total);
  }, [stats.byDistrict]);
  const maxLate = Math.max(1, ...districtRows.map((d) => d.late));

  const productRows = useMemo(
    () => [...stats.productsSoldToday].sort((a, b) => b.qty - a.qty),
    [stats.productsSoldToday]
  );
  const maxQty = Math.max(1, ...productRows.map((p) => p.qty));

  const lateOutlets = useMemo(
    () => stats.outletStats.filter((o) => o.status === 'late'),
    [stats.outletStats]
  );

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack} aria-label="ត្រឡប់">
          ‹
        </button>
        <h1 className={styles.title}>ផ្ទាំងគ្រប់គ្រង</h1>
        <div className={styles.headerActions}>
          <button
            className={`${styles.manageBtn} ${showManage ? styles.manageBtnActive : ''}`}
            onClick={() => setShowManage(!showManage)}
            aria-label="គ្រប់គ្រង"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v1"/><path d="M12 20v1"/><path d="M5.6 5.6l.7.7"/><path d="M17.7 17.7l.7.7"/><path d="M3 12h1"/><path d="M20 12h1"/><path d="M5.6 18.4l.7-.7"/><path d="M17.7 6.3l.7-.7"/><circle cx="12" cy="12" r="4"/></svg>
          </button>
          {onOpenAccount && (
            <button className={styles.accountBtn} onClick={onOpenAccount} aria-label="គណនី">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </button>
          )}
        </div>
      </div>

      {showManage ? (
        <div className={styles.managePanel}>
          <AdminManage />
        </div>
      ) : (
      <div className={styles.content}>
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

     

        <section className={styles.section}>
          <div className={styles.sectionHeaderRow}>
            <h2 className={styles.sectionTitle}>លក់បានថ្ងៃនេះ</h2>
            <span className={styles.totalCasesBadge}>{stats.totalCasesToday} កេស</span>
          </div>
         
        </section>


      </div>
      )}
    </div>
  );
}