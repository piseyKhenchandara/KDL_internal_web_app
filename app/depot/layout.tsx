'use client';

import { useEffect } from 'react';
import { useApp } from '@/lib/AppContext';

export default function DepotLayout({ children }: { children: React.ReactNode }) {
  const { setRole, orders } = useApp();

  useEffect(() => {
    setRole('depot');
  }, [setRole]);

  const latestOrder = orders[0];

  return (
    <>
      {children}
    </>
  );
}
