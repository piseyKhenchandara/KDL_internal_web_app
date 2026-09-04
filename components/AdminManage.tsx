'use client';

import { useState } from 'react';
import { useAdminData } from '@/lib/AdminContext';
import { KANDAL_DISTRICTS } from '@/lib/DistrictContext';
import styles from './AdminManage.module.css';

type Tab = 'districts' | 'sales' | 'products' | 'promotions';

const TABS: { key: Tab; label: string; icon: 'district' | 'sales' | 'product' | 'promo' }[] = [
  { key: 'districts', label: 'ស្រុក', icon: 'district' },
  { key: 'sales', label: 'អ្នកលក់', icon: 'sales' },
  { key: 'products', label: 'ផលិតផល', icon: 'product' },
  { key: 'promotions', label: 'ប្រូម៉ូសិន', icon: 'promo' },
];

function TabIcon({ type }: { type: (typeof TABS)[number]['icon'] }) {
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (type) {
    case 'district':
      return <svg {...common}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
    case 'sales':
      return <svg {...common}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
    case 'product':
      return <svg {...common}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>;
    case 'promo':
      return <svg {...common}><path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>;
  }
}

const PRODUCT_CATS: { value: 'water' | 'beer' | 'bev' | 'ringpull'; label: string }[] = [
  { value: 'water', label: 'ទឹក' },
  { value: 'beer', label: 'ស្រា' },
  { value: 'bev', label: 'ភេសជ្ជៈ' },
  { value: 'ringpull', label: 'ក្រវិល' },
];

export default function AdminManage() {
  const [activeTab, setActiveTab] = useState<Tab>('districts');

  return (
    <div className={styles.wrapper}>
      {/* Tab Navigation */}
      <div className={styles.tabBar}>
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            <span className={styles.tabIcon}><TabIcon type={tab.icon} /></span>
            <span className={styles.tabLabel}>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className={styles.tabContent}>
        {activeTab === 'districts' && <DistrictsTab />}
        {activeTab === 'sales' && <SalesTab />}
        {activeTab === 'products' && <ProductsTab />}
        {activeTab === 'promotions' && <PromotionsTab />}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   DISTRICTS TAB
   ═══════════════════════════════════════════════════════════════ */
function DistrictsTab() {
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
    <div className={styles.tabPanel}>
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
                  ✕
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

/* ═══════════════════════════════════════════════════════════════
   SALES PEOPLE TAB
   ═══════════════════════════════════════════════════════════════ */
function SalesTab() {
  const { salesPeople, addSalePerson, removeSalePerson } = useAdminData();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [district, setDistrict] = useState('');

  const handleAdd = () => {
    if (!name.trim() || !password.trim()) return;
    addSalePerson({ name: name.trim(), password: password.trim(), district: district.trim() || 'មិនកំណត់' });
    setName('');
    setPassword('');
    setDistrict('');
  };

  return (
    <div className={styles.tabPanel}>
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
        <input
          className={styles.input}
          placeholder="ស្រុក"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        />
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

/* ═══════════════════════════════════════════════════════════════
   PRODUCTS TAB
   ═══════════════════════════════════════════════════════════════ */
function ProductsTab() {
  const { products, addProduct, removeProduct } = useAdminData();
  const [name, setName] = useState('');
  const [cat, setCat] = useState<'water' | 'beer' | 'bev' | 'ringpull'>('beer');
  const [meta, setMeta] = useState('');
  const [price, setPrice] = useState('');
  const [img, setImg] = useState('');

  const handleAdd = () => {
    if (!name.trim()) return;
    addProduct({
      name: name.trim(),
      cat,
      meta: meta.trim(),
      price: Number(price) || 0,
      img: img.trim() || '/placeholder.png',
    });
    setName('');
    setMeta('');
    setPrice('');
    setImg('');
  };

  return (
    <div className={styles.tabPanel}>
      <div className={styles.formGrid}>
        <input
          className={styles.input}
          placeholder="ឈ្មោះផលិតផល"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className={styles.input}
          value={cat}
          onChange={(e) => setCat(e.target.value as typeof cat)}
        >
          {PRODUCT_CATS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          className={styles.input}
          placeholder="ព័ត៌មានលម្អិត (meta)"
          value={meta}
          onChange={(e) => setMeta(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="តម្លៃ ($)"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          className={styles.input}
          placeholder="ទីតាំងរូបភាព (img path)"
          value={img}
          onChange={(e) => setImg(e.target.value)}
        />
        <button className={styles.addBtn} onClick={handleAdd}>
          បន្ថែម
        </button>
      </div>

      <div className={styles.listSection}>
        <h3 className={styles.listTitle}>ផលិតផល ({products.length})</h3>
        {products.length === 0 ? (
          <p className={styles.emptyText}>មិនទាន់មានផលិតផលបន្ថែមទេ</p>
        ) : (
          <div className={styles.cardList}>
            {products.map((p) => (
              <div key={p.id} className={styles.card}>
                <div className={styles.cardInfo}>
                  <span className={styles.cardName}>{p.name}</span>
                  <span className={styles.cardMeta}>
                    {PRODUCT_CATS.find((c) => c.value === p.cat)?.label} • ${p.price.toFixed(2)}
                  </span>
                  {p.meta && <span className={styles.cardMeta}>{p.meta}</span>}
                </div>
                <button className={styles.cardRemove} onClick={() => removeProduct(p.id)}>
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

/* ═══════════════════════════════════════════════════════════════
   PROMOTIONS TAB
   ═══════════════════════════════════════════════════════════════ */
function PromotionsTab() {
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
    <div className={styles.tabPanel}>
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
                  <span className={styles.cardName}>🎁 {p.title}</span>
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
                    លុ�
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
