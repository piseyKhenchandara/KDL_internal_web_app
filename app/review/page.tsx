'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/AppContext';

export default function ReviewPage() {
  const router = useRouter();
  const { role } = useApp();

  useEffect(() => {
    router.replace(role === 'depot' ? '/depot/review' : '/sale/review');
  }, [router, role]);

  return null;
}
