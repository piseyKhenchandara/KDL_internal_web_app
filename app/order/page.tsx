'use client';

import { useRouter } from 'next/navigation';
import OrderScreen from '@/components/OrderScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function OrderPage() {
  const router = useRouter();
  const { outlets, selectedOutlet, setSelectedOutlet, cart, freeItems, handleQtyChange, handleFreeQtyChange } = useApp();

  return (
    <OrderScreen
      outlet={selectedOutlet}
      products={PRODUCTS}
      outlets={outlets}
      cart={cart}
      freeItems={freeItems}
      onQtyChange={handleQtyChange}
      onFreeQtyChange={handleFreeQtyChange}
      onBack={() => router.push('/outlet')}
      onChangeOutlet={(o) => setSelectedOutlet(o)}
      onGoReview={() => router.push('/review')}
    />
  );
}
