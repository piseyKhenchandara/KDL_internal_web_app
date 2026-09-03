'use client';

import { useState, useEffect } from 'react';
import styles from '../ReviewScreen.module.css';

interface QtyInputProps {
  value: number;
  onChange: (qty: number) => void;
}

export default function QtyInput({ value, onChange }: QtyInputProps) {
  const [localValue, setLocalValue] = useState(String(value));

  // Sync local state when external value changes (e.g., from promo selection)
  useEffect(() => {
    setLocalValue(String(value));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow any input including empty string - don't commit yet
    setLocalValue(e.target.value);
  };

  const handleBlur = () => {
    const num = parseInt(localValue, 10);
    if (isNaN(num) || num < 1) {
      // Reset to 1 if invalid, don't remove item
      setLocalValue('1');
      onChange(1);
    } else {
      setLocalValue(String(num));
      onChange(num);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      (e.target as HTMLInputElement).blur();
    }
  };

  return (
    <input
      className={styles.qtyInput}
      type="number"
      min="1"
      value={localValue}
      onChange={handleChange}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    />
  );
}
