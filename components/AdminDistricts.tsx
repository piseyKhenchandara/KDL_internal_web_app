'use client';

import { useState } from 'react';
import { useAdminData } from '@/lib/AdminContext';
import { KANDAL_DISTRICTS } from '@/lib/DistrictContext';
import styles from './AdminSection.module.css';

export default function AdminDistricts() {
  const { districts, addDistrict, removeDistrict } = useAdminData();
  const [name, setName] = useState('');

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (districts.some((d) => d.name === trimmed)) return;
    addDistrict({ name: trimmed });
    setName('');
  };

  return (
    <div className={styles.panel}>
      <div className={styles.addRow}>
        <input
          className={styles.input}
          placeholder="ឈ្មោះស្រុកថ្មី..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button className={styles.addBtn} onClick={handleAdd}>
          បន្ថែម
        </button>
      </div>

      <div className={styles.listSection}>
        <h3 className={styles.listTitle}>ស្រុកក្នុងប្រព័ន្ធ ({districts.length})</h3>
        {districts.length === 0 ? (
          <p className={styles.emptyText}>មិនទាន់មានស្រុកបន្ថែមទេ</p>
        ) : (
          <div className={styles.chipList}>
            {districts.map((d) => (
              <div key={d.id} className={styles.chip}>
                <span>{d.name}</span>
                <button className={styles.chipRemove} onClick={() => removeDistrict(d.id)}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.listSection}>
        <h3 className={styles.listTitle}>ស្រុកគោលកណ្ដាល ({KANDAL_DISTRICTS.length})</h3>
        <div className={styles.chipList}>
          {KANDAL_DISTRICTS.map((d) => (
            <span key={d} className={`${styles.chip} ${styles.chipReadonly}`}>{d}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
