'use client';

import { useEffect } from 'react';
import { useApp } from '@/lib/AppContext';

export default function SaleLayout({ children }: { children: React.ReactNode }) {
  const { setRole } = useApp();

  useEffect(() => {
    setRole('sale');
  }, [setRole]);

  return <>{children}</>;
}
