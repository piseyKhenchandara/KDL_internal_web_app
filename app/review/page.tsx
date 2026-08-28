'use client';

import { useRouter } from 'next/navigation';
import ReviewScreen from '@/components/ReviewScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function ReviewPage() {
  const router = useRouter();
  const { selectedOutlet, cart, freeItems, role, handleQtyChange } = useApp();

  return (
    <ReviewScreen
      outlet={selectedOutlet}
      cart={cart}
      freeItems={freeItems}
      products={PRODUCTS}
      source={role === 'depot' ? 'depot' : 'sale'}
      onBack={() => router.back()}
      onConfirm={() => router.push('/confirm')}
      onQtyChange={handleQtyChange}
    />
  );
}
