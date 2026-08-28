'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

// lib/DistrictContext.tsx
export const KANDAL_DISTRICTS = [
  'តាខ្មៅ',
  'កណ្ដាលស្ទឹង',
  'ស្អាង',
  'ដង្កោ',
  'អង្គស្នួល',
  'កោធុំ',
  'ខ្សាច់កណ្ដាល',
  'កៀនស្វាយ',
  'ល្វាឯម',
  'លើកដែក',
  'គងពិសី',
] as const;
interface DistrictContextValue {
  district: string; // '' means "All districts"
  setDistrict: (d: string) => void;
}

const DistrictContext = createContext<DistrictContextValue | undefined>(undefined);

export function DistrictProvider({ children }: { children: ReactNode }) {
  const [district, setDistrict] = useState<string>('តាខ្មៅ');
  return (
    <DistrictContext.Provider value={{ district, setDistrict }}>
      {children}
    </DistrictContext.Provider>
  );
}

export function useDistrict() {
  const ctx = useContext(DistrictContext);
  if (!ctx) throw new Error('useDistrict must be used within DistrictProvider');
  return ctx;
}