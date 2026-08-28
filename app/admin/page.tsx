'use client';

import { useRouter } from 'next/navigation';
import AdminScreen from '@/components/AdminScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function AdminPage() {
  const router = useRouter();
  const { outlets } = useApp();

  return (
    <AdminScreen
      outlets={outlets}
      products={PRODUCTS}
      onBack={() => router.push('/')}
      onOpenAccount={() => router.push('/account')}
    />
  );
}
