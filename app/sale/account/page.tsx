'use client';

import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import AccountScreen from '@/components/AccountScreen';
import { useApp } from '@/lib/AppContext';
import { OrderData } from '@/components/OrderCard';

const SALE_PROFILE = { name: 'កែវ កុលយុត', roleName: 'Sale', avatar: '/sale_profile.jpg' };

export default function SaleAccountPage() {
  const router = useRouter();
  const { setRole, handleReset, orders, updateOrderStatus } = useApp();

  const filteredOrders: OrderData[] = useMemo(() => {
    return orders.map(o => ({
      id: o.id,
      date: new Date(o.createdAt).toLocaleDateString('en-US'),
      storeName: o.createdByRole === 'depot' ? (o.createdByName || o.outletName) : o.outletName,
      storePhone: o.createdByPhone || '',
      status: (o.status === 'rejected' ? 'cancelled' : o.status) as OrderData['status'],
      items: o.items,
      totalCases: o.totalCases,
      totalRingpull: o.totalRingpull || 0,
    }));
  }, [orders]);

  return (
    <AccountScreen
      name={SALE_PROFILE.name}
      roleName={SALE_PROFILE.roleName}
      avatar={SALE_PROFILE.avatar}
      showDistrict={true}
      orders={filteredOrders}
      onUpdateOrderStatus={(id, status) => updateOrderStatus(id, status as any)}
      readOnly={false}
      onBack={() => router.push('/sale/outlets')}
      onGoHome={() => router.push('/sale/outlets')}
      onLogout={() => { handleReset(); setRole('sale'); router.push('/'); }}
    />
  );
}
