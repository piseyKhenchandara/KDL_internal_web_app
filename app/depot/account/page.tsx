'use client';

import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import AccountScreen from '@/components/AccountScreen';
import { useApp } from '@/lib/AppContext';
import { OrderData } from '@/components/OrderCard';

const DEPOT_PROFILE = { name: 'ខាណាក់7777', roleName: 'Depot', avatar: '/depot_profile.webp', salePhone: '+85512345678' };

export default function DepotAccountPage() {
  const router = useRouter();
  const { setRole, handleReset, orders, updateOrderStatus } = useApp();

  const filteredOrders: OrderData[] = useMemo(() => {
    return orders
      .filter(o => o.createdByRole === 'depot' && o.createdByName === DEPOT_PROFILE.name)
      .map(o => ({
        id: o.id,
        date: new Date(o.createdAt).toLocaleDateString('en-US'),
        storeName: o.createdByName || o.outletName,
        storePhone: '',
        status: (o.status === 'rejected' ? 'cancelled' : o.status) as OrderData['status'],
        items: o.items,
        totalCases: o.totalCases,
        totalRingpull: o.totalRingpull || 0,
      }));
  }, [orders]);

  return (
    <AccountScreen
      name={DEPOT_PROFILE.name}
      roleName={DEPOT_PROFILE.roleName}
      avatar={DEPOT_PROFILE.avatar}
      showDistrict={false}
      orders={filteredOrders}
      readOnly={true}
      salePhone={DEPOT_PROFILE.salePhone}
      onUpdateOrderStatus={(id, status) => updateOrderStatus(id, status as any)}
      onBack={() => router.push('/depot/order')}
      onGoHome={() => router.push('/depot/order')}
      onLogout={() => { handleReset(); setRole('sale'); router.push('/'); }}
    />
  );
}
