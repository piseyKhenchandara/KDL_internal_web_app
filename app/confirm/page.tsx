'use client';

import { useRouter } from 'next/navigation';
import ConfirmScreen from '@/components/ConfirmScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function ConfirmPage() {
  const router = useRouter();
  const { selectedOutlet, cart, freeItems, handleReset, role } = useApp();

  return (
    <ConfirmScreen
      outlet={selectedOutlet}
      cart={cart}
      freeItems={freeItems}
      products={PRODUCTS}
      role={role}
      onNewOrder={() => { handleReset(); router.push(role === 'depot' ? '/depot' : '/outlet'); }}
    />
  );
}
