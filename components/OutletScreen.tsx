'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { Outlet } from '@/lib/types';
import { OUTLET_DATA, OutletData, isOverdue, getDaysSinceLastOrder } from '@/lib/outletData';
import { useDistrict, KANDAL_DISTRICTS } from '@/lib/DistrictContext';
import TopBar from './ui/TopBar';
import IconButton from './ui/IconButton';
import SearchBox from './ui/SearchBox';
import OutletRow from './ui/OutletRow';
import ModalSheet from './ui/ModalSheet';
import HistoryModal from './HistoryModal';
import styles from './OutletScreen.module.css';

interface OutletScreenProps {
  outlets: Outlet[];
  onSelect: (o: Outlet) => void;
  onAddOutlet: (name: string, area: string, phone: string) => void;
  onOpenAccount: () => void;
}

export default function OutletScreen({ outlets, onSelect, onAddOutlet, onOpenAccount }: OutletScreenProps) {
  const { district, setDistrict } = useDistrict();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [historyOutlet, setHistoryOutlet] = useState<Outlet | null>(null);
  const [name, setName] = useState('');
  const [area, setArea] = useState('គីនស្វាយ');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  // Calculate stats scoped to the selected district (or all, if none selected)
  const stats = useMemo(() => {
    const inDistrict = district 
      ? outlets.filter((o) => o.area === district) 
      : outlets;
    const total = inDistrict.length;
    const overdue = inDistrict.filter((o) => {
      const data = OUTLET_DATA.find((d) => d.code === o.code);
      return data?.status === 'Overdue';
    }).length;
    const onTrack = inDistrict.filter((o) => {
      const data = OUTLET_DATA.find((d) => d.code === o.code);
      return data?.status === 'On track';
    }).length;
    const noData = inDistrict.filter((o) => {
      const data = OUTLET_DATA.find((d) => d.code === o.code);
      return data?.status === 'No data';
    }).length;
    return { total, overdue, onTrack, noData };
  }, [district, outlets]);

  // Filter by district + search, then sort: overdue first, then by days since last order
  const sortedOutlets = useMemo(() => {
    // Deduplicate outlets by code (keep first occurrence)
    const outletMap = new Map<string, Outlet>();
    
    outlets.forEach((o) => {
      if (!outletMap.has(o.code)) {
        outletMap.set(o.code, o);
      }
    });

    const uniqueOutlets = Array.from(outletMap.values());
    
    const filtered = uniqueOutlets.filter((o) => {
      const matchesSearch = !search || o.name.includes(search) || o.code.includes(search);
      // Use o.area (which contains the district from your mapping)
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

  function handleSave() {
    if (!name.trim() || !area.trim()) {
      setError(true);
      return;
    }
    onAddOutlet(name.trim(), area.trim(), phone.trim());
    setModalOpen(false);
    setName('');
    setArea('គីនស្វាយ');
    setPhone('');
    setError(false);
  }

  return (
    <div className={styles.wrapper}>
      <TopBar>
        <img src="/image.png" alt="KDL" className={styles.logo} />
        <div className={styles.center}>
          <h1>សួស្តី សុខ ដារា</h1>
          <p>តំណាងចែកចាយ</p>
        </div>
        <div className={styles.profilePic} onClick={onOpenAccount}>
          <img src="/sale.png" alt="Sale Rep" />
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

        {sortedOutlets.map((o) => {
          const outletData = OUTLET_DATA.find((d) => d.code === o.code);
          // Use code + district as unique key
          const uniqueKey = `${o.code}-${outletData?.district || 'unknown'}`;
          return (
            <OutletRow
              key={uniqueKey}
              outlet={o}
              onClick={() => onSelect(o)}
              onViewHistory={() => setHistoryOutlet(o)}
              data={outletData}
            />
          );
        })}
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
        <select
          className={styles.formInput}
          value={area}
          onChange={(e) => { setArea(e.target.value); setError(false); }}
        >
          <option value="">ជ្រើសរើសស្រុក</option>
          {KANDAL_DISTRICTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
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