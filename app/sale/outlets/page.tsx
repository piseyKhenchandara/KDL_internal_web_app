'use client';

import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect, useMemo } from 'react';
import { Outlet } from '@/lib/types';
import { OUTLET_DATA, isOverdue, getDaysSinceLastOrder } from '@/lib/outletData';
import { useDistrict } from '@/lib/DistrictContext';
import { useApp } from '@/lib/AppContext';
import TopBar from '@/components/ui/TopBar';
import SearchBox from '@/components/ui/SearchBox';
import OutletRow from '@/components/ui/OutletRow';
import ModalSheet from '@/components/ui/ModalSheet';
import HistoryModal from '@/components/HistoryModal';
import styles from '@/components/OutletScreen.module.css';
import orderStyles from './OrdersList.module.css';

export default function SaleOutletsPage() {
  const router = useRouter();
  const { outlets, setSelectedOutlet, handleAddOutlet, orders, updateOrderStatus } = useApp();
  const { district } = useDistrict();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [historyOutlet, setHistoryOutlet] = useState<Outlet | null>(null);
  const [name, setName] = useState('');
  const [area, setArea] = useState('គីនស្វាយ');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const sortedOutlets = useMemo(() => {
    const outletMap = new Map<string, Outlet>();
    outlets.forEach((o) => {
      if (!outletMap.has(o.code)) outletMap.set(o.code, o);
    });
    const uniqueOutlets = Array.from(outletMap.values());
    const filtered = uniqueOutlets.filter((o) => {
      const matchesSearch = !search || o.name.includes(search) || o.code.includes(search);
      const matchesDistrict = !district || o.area === district;
      return matchesSearch && matchesDistrict;
    });
    return [...filtered].sort((a, b) => {
      const aData = OUTLET_DATA.find((d) => d.code === a.code);
      const bData = OUTLET_DATA.find((d) => d.code === b.code);
      const aOverdue = aData ? isOverdue(aData) : false;
      const bOverdue = bData ? isOverdue(bData) : false;
      if (aOverdue && !bOverdue) return -1;
      if (!aOverdue && bOverdue) return 1;
      const aDays = aData ? getDaysSinceLastOrder(aData) : 0;
      const bDays = bData ? getDaysSinceLastOrder(bData) : 0;
      return bDays - aDays;
    });
  }, [outlets, search, district]);

  useEffect(() => {
    if (modalOpen && nameRef.current) {
      setTimeout(() => nameRef.current?.focus(), 280);
    }
  }, [modalOpen]);

  function handleSelect(o: Outlet) {
    setSelectedOutlet(o);
    router.push('/sale/order');
  }

  function handleSave() {
    if (!name.trim() || !area.trim()) {
      setError(true);
      return;
    }
    handleAddOutlet(name.trim(), area.trim(), phone.trim());
    setModalOpen(false);
    setName('');
    setArea('គីនស្វាយ');
    setPhone('');
    setError(false);
    router.push('/sale/order');
  }

  return (
    <div className={styles.wrapper}>
      <TopBar>
        <img src="/image.png" alt="KDL" className={styles.logo} />
        <div className={styles.center}>
          <h1>សួស្តី កែវ កុលយុត</h1>
          <p>ភ្នាក់ងារលក់</p>
        </div>
        <div className={styles.profilePic} onClick={() => router.push('/account')}>
          <img src="/sale_profile.jpg" alt="Sale Rep" />
        </div>
      </TopBar>

      <div className={styles.bodyScroll}>
        <div className={styles.searchRow}>
          <SearchBox value={search} onChange={setSearch} placeholder="ស្វែងរកហាង..." />
          <div className={styles.addBtn} onClick={() => setModalOpen(true)} title="Add new outlet">
            <svg viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </div>
        </div>

        {sortedOutlets.length === 0 ? (
          <div className={styles.emptyState}>
            <svg viewBox="0 0 24 24" className={styles.emptyIcon}>
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <p className={styles.emptyText}>មិនមានហាងនៅក្នុងស្រុកនេះទេ</p>
            <p className={styles.emptySubtext}>សូមជ្រើសរើសស្រុកផ្សេង ឬបន្ថែមហាងថ្មី</p>
          </div>
        ) : (
          sortedOutlets.map((o) => {
            const outletData = OUTLET_DATA.find((d) => d.code === o.code);
            const uniqueKey = `${o.code}-${outletData?.district || 'unknown'}`;
            const outletOrders = orders.filter(order => order.outletName === o.name).slice(0, 3);
            return (
              <div key={uniqueKey}>
                <OutletRow
                  outlet={o}
                  onClick={() => handleSelect(o)}
                  onViewHistory={() => setHistoryOutlet(o)}
                  onCall={() => window.open(`tel:${o.phone || ''}`)}
                  data={outletData}
                />
              </div>
            );
          })
        )}
      </div>

      <ModalSheet open={modalOpen} onClose={() => setModalOpen(false)}>
        <h2 className={styles.modalTitle}>បន្ថែមហាងថ្មី</h2>
        <p className={styles.modalSubtitle}>បំពេញព័ត៌មានហាង</p>
        <input
          ref={nameRef}
          className={styles.formInput}
          placeholder="ឈ្មោះហាង"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(false); }}
        />
        <input
          className={styles.formInput}
          placeholder="តំបន់ / ស្រុក"
          value={area}
          onChange={(e) => { setArea(e.target.value); setError(false); }}
        />
        <input
          className={styles.formInput}
          placeholder="លេខទូរស័ព្ទ (ស្រេចចិត្ត)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        {error && <div className={styles.formError}>សូមបំពេញឈ្មោះ និងតំបន់</div>}
        <div className={styles.btnRow}>
          <button className={styles.confirmBtn} onClick={handleSave}>រក្សាទុក & បន្ត</button>
        </div>
        <div className={styles.cancelLink} onClick={() => setModalOpen(false)}>បោះបង់</div>
      </ModalSheet>

      {historyOutlet && (
        <HistoryModal outlet={historyOutlet} onClose={() => setHistoryOutlet(null)} />
      )}
    </div>
  );
}
