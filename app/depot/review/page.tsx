'use client';

import { useRouter } from 'next/navigation';
import ReviewScreen from '@/components/ReviewScreen';
import { useApp } from '@/lib/AppContext';
import { PRODUCTS } from '@/lib/data';

export default function DepotReviewPage() {
  const router = useRouter();
  const { cart, freeItems, handleQtyChange } = useApp();

  return (
    <ReviewScreen
      outlet={null}
      cart={cart}
      freeItems={freeItems}
      products={PRODUCTS}
      source="depot"
      onBack={() => router.back()}
      onConfirm={(note?: string) => router.push('/depot/confirm')}
      onQtyChange={handleQtyChange}
    />
  );
}
