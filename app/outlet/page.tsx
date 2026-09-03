'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function OutletPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/sale/outlets');
  }, [router]);

  return null;
}
