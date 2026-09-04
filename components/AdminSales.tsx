'use client';

import { useState } from 'react';
import { useAdminData } from '@/lib/AdminContext';
import { KANDAL_DISTRICTS } from '@/lib/DistrictContext';
import styles from './AdminSection.module.css';

export default function AdminSales() {
  const { salesPeople, addSalePerson, removeSalePerson } = useAdminData();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [district, setDistrict] = useState('');

  const handleAdd = () => {
    if (!name.trim() || !password.trim() || !district) return;
    addSalePerson({ name: name.trim(), password: password.trim(), district });
    setName('');
    setPassword('');
    setDistrict('');
  };

  return (
    <div className={styles.panel}>
      <div className={styles.formGrid}>
        <input
          className={styles.input}
          placeholder="ឈ្មោះអ្នកលក់"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className={styles.input}
          type="password"
          placeholder="ពាក្យសម្ងាត់"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <select
          className={styles.input}
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        >
          <option value="">ជ្រើសរើសស្រុក</option>
          {KANDAL_DISTRICTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <button className={styles.addBtn} onClick={handleAdd}>
          បន្ថែម
        </button>
      </div>

      <div className={styles.listSection}>
        <h3 className={styles.listTitle}>អ្នកលក់ ({salesPeople.length})</h3>
        {salesPeople.length === 0 ? (
          <p className={styles.emptyText}>មិនទាន់មានអ្នកលក់បន្ថែមទេ</p>
        ) : (
          <div className={styles.cardList}>
            {salesPeople.map((s) => (
              <div key={s.id} className={styles.card}>
                <div className={styles.cardInfo}>
                  <span className={styles.cardName}>{s.name}</span>
                  <span className={styles.cardMeta}>ពាក្យសម្ងាត់: {'•'.repeat(Math.min(s.password.length, 8))}</span>
                  <span className={styles.cardMeta}>{s.district}</span>
                </div>
                <button className={styles.cardRemove} onClick={() => removeSalePerson(s.id)}>
                  លុប
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
