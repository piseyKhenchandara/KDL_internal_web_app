'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';

export default function ConfirmPage() {
  const router = useRouter();
  const { role } = useApp();

  useEffect(() => {
    router.replace(role === 'depot' ? '/depot/confirm' : '/sale/confirm');
  }, [router, role]);

  return null;
}
