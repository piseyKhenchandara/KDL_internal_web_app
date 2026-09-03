'use client';

import { useRouter } from 'next/navigation';
import ReviewScreen from '@/components/ReviewScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function SaleReviewPage() {
  const router = useRouter();
  const { selectedOutlet, cart, freeItems, handleQtyChange } = useApp();

  return (
    <ReviewScreen
      outlet={selectedOutlet}
      cart={cart}
      freeItems={freeItems}
      products={PRODUCTS}
      source="sale"
      onBack={() => router.back()}
      onConfirm={() => router.push('/sale/confirm')}
      onQtyChange={handleQtyChange}
    />
  );
}
