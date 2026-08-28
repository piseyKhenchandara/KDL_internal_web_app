'use client';

import { useMemo } from 'react';
import { Outlet, Product } from '@/lib/types';

import styles from './AdminScreen.module.css';
import chartStyles from './Charts.module.css';
import { getAdminStats } from '@/lib/Adminstats';
import { KANDAL_DISTRICTS, useDistrict } from '@/lib/DistrictContext';
import BarRow from './Barrow';
import DonutChart from './Donutchart';
import { withFullKandalCoverage } from '@/lib/Districtcoverage';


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
        {onOpenAccount && (
          <button className={styles.accountBtn} onClick={onOpenAccount} aria-label="គណនី">
            ⚙
          </button>
        )}
      </div>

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

        
      </div>
    </div>
  );
}