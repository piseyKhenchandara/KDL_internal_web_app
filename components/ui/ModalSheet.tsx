'use client';

import { useEffect } from 'react';
import styles from './ModalSheet.module.css';

interface ModalSheetProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function ModalSheet({ open, onClose, children }: ModalSheetProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <div
      className={`${styles.overlay} ${open ? styles.open : ''}`}
      onClick={onClose}
    >
      <div className={styles.sheet} onClick={(e) => e.stopPropagation()}>
        <div className={styles.handle} />
        {children}
      </div>
    </div>
  );
}
