'use client';

import { useState } from 'react';
import { useAdminData } from '@/lib/AdminContext';
import styles from './AdminSection.module.css';

export default function AdminPromotions() {
  const { promotions, addPromotion, removePromotion, togglePromotion } = useAdminData();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [productName, setProductName] = useState('');
  const [buyQty, setBuyQty] = useState('');
  const [freeQty, setFreeQty] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleAdd = () => {
    if (!title.trim()) return;
    addPromotion({
      title: title.trim(),
      description: description.trim(),
      productName: productName.trim(),
      buyQty: Number(buyQty) || 0,
      freeQty: Number(freeQty) || 0,
      startDate: startDate || '',
      endDate: endDate || '',
      active: true,
    });
    setTitle('');
    setDescription('');
    setProductName('');
    setBuyQty('');
    setFreeQty('');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className={styles.panel}>
      <div className={styles.formGrid}>
        <input
          className={styles.input}
          placeholder="ចំណងជើងប្រូម៉ូសិន"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="ផលិតផល"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="ទិញ (qty)"
          type="number"
          value={buyQty}
          onChange={(e) => setBuyQty(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="ឥតគិតថ្លៃ (qty)"
          type="number"
          value={freeQty}
          onChange={(e) => setFreeQty(e.target.value)}
        />
        <input
          className={styles.input}
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <input
          className={styles.input}
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="ពិពណ៌នា"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button className={styles.addBtn} onClick={handleAdd}>
          បន្ថែម
        </button>
      </div>

      <div className={styles.listSection}>
        <h3 className={styles.listTitle}>ប្រូម៉ូសិន ({promotions.length})</h3>
        {promotions.length === 0 ? (
          <p className={styles.emptyText}>មិនទាន់មានប្រូម៉ូសិនបន្ថែមទេ</p>
        ) : (
          <div className={styles.cardList}>
            {promotions.map((p) => (
              <div key={p.id} className={`${styles.card} ${!p.active ? styles.cardInactive : ''}`}>
                <div className={styles.cardInfo}>
                  <span className={styles.cardName}>{p.title}</span>
                  {p.productName && <span className={styles.cardMeta}>{p.productName}</span>}
                  {(p.buyQty > 0 || p.freeQty > 0) && (
                    <span className={styles.cardMeta}>
                      ទិញ {p.buyQty} → ឥតគិតថ្លៃ {p.freeQty}
                    </span>
                  )}
                  {(p.startDate || p.endDate) && (
                    <span className={styles.cardMeta}>
                      {p.startDate || '?'} → {p.endDate || '?'}
                    </span>
                  )}
                  {p.description && <span className={styles.cardMeta}>{p.description}</span>}
                </div>
                <div className={styles.cardActions}>
                  <button
                    className={`${styles.toggleBtn} ${p.active ? styles.toggleBtnActive : ''}`}
                    onClick={() => togglePromotion(p.id)}
                  >
                    {p.active ? 'សកម្ម' : 'ផ្អាក'}
                  </button>
                  <button className={styles.cardRemove} onClick={() => removePromotion(p.id)}>
                    លុប
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
