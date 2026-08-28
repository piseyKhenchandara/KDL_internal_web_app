'use client';

import { useRouter } from 'next/navigation';
import DepotScreen from '@/components/DepotScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function DepotPage() {
  const router = useRouter();
  const { cart, freeItems, handleQtyChange, handleFreeQtyChange } = useApp();

  return (
    <DepotScreen
      products={PRODUCTS}
      cart={cart}
      freeItems={freeItems}
      onQtyChange={handleQtyChange}
      onFreeQtyChange={handleFreeQtyChange}
      onConfirm={() => router.push('/review')}
      onOpenAccount={() => router.push('/account')}
      depotName="Depot"
    />
  );
}
