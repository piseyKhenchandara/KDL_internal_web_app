'use client';

import { useRouter } from 'next/navigation';
import ConfirmScreen from '@/components/ConfirmScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function DepotConfirmPage() {
  const router = useRouter();
  const { cart, freeItems, handleReset } = useApp();

  return (
    <ConfirmScreen
      outlet={null}
      cart={cart}
      freeItems={freeItems}
      products={PRODUCTS}
      role="depot"
      onNewOrder={() => { handleReset(); router.push('/depot/account'); }}
    />
  );
}
