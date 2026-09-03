'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DepotPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/depot/order');
  }, [router]);

  return null;
}
