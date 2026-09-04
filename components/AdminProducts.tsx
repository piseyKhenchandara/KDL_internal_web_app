'use client';

import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { useAdminData } from '@/lib/AdminContext';
import styles from './AdminSection.module.css';

const PRODUCT_CATS: { value: 'water' | 'beer' | 'bev' | 'ringpull'; label: string }[] = [
  { value: 'water', label: 'ទឹក' },
  { value: 'beer', label: 'ស្រា' },
  { value: 'bev', label: 'ភេសជ្ជៈ' },
  { value: 'ringpull', label: 'ក្រវិល' },
];

export default function AdminProducts() {
  const { products, addProduct, removeProduct } = useAdminData();
  const [name, setName] = useState('');
  const [cat, setCat] = useState<'water' | 'beer' | 'bev' | 'ringpull'>('beer');
  const [meta, setMeta] = useState('');
  const [price, setPrice] = useState('');
  const [img, setImg] = useState('');
  const [imgPreview, setImgPreview] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImgPreview(result);
        setImg(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleAdd = () => {
    if (!name.trim()) return;
    addProduct({
      name: name.trim(),
      cat,
      meta: meta.trim(),
      price: Number(price) || 0,
      img: img || '/placeholder.png',
    });
    setName('');
    setMeta('');
    setPrice('');
    setImg('');
    setImgPreview('');
  };

  return (
    <div className={styles.panel}>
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
        <div
          className={`${styles.dropzone} ${isDragging ? styles.dropzoneActive : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className={styles.fileInput}
            onChange={handleFileInput}
          />
          {imgPreview ? (
            <img src={imgPreview} alt="Preview" className={styles.previewImg} />
          ) : (
            <div className={styles.dropzoneContent}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <span>ទាញរូបភាពមកទីនេះ ឬចុងដើម្បីជ្រើស</span>
            </div>
          )}
        </div>
      </div>

      {/* Add Button at Bottom */}
      <button className={styles.addBtn} onClick={handleAdd}>
        បន្ថែម
      </button>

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
