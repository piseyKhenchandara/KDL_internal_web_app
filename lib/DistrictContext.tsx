'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

// lib/DistrictContext.tsx
export const KANDAL_DISTRICTS = [
  'Angk Snuol',
  'Kandal Stueng',
  'Kaoh Thum',
  'Khsach Kandal',
  'Kien Svay',
  'Lvea Aem',
  'Mukh Kampul',
  'Ponhea Lueu',
  "S'ang",
  'Leuk Daek',
] as const;
interface DistrictContextValue {
  district: string; // '' means "All districts"
  setDistrict: (d: string) => void;
}

const DistrictContext = createContext<DistrictContextValue | undefined>(undefined);

export function DistrictProvider({ children }: { children: ReactNode }) {
  const [district, setDistrict] = useState<string>('');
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