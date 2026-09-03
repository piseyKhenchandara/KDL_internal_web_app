'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function OrderPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/sale/order');
  }, [router]);

  return null;
}
