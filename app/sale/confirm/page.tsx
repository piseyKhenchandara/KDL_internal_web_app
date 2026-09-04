'use client';

import { useRouter } from 'next/navigation';
import ConfirmScreen from '@/components/ConfirmScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function SaleConfirmPage() {
  const router = useRouter();
  const { selectedOutlet, cart, freeItems, handleReset } = useApp();

  return (
    <ConfirmScreen
      outlet={selectedOutlet}
      cart={cart}
      freeItems={freeItems}
      products={PRODUCTS}
      role="sale"
      onNewOrder={() => { handleReset(); router.push('/sale/outlets'); }}
    />
  );
}
