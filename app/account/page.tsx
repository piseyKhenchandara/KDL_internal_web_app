'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect, useMemo } from 'react';
import AccountScreen from '@/components/AccountScreen';
import { useApp } from '@/lib/AppContext';
import { OrderData } from '@/components/OrderCard';

const ROLE_PROFILES: Record<string, { name: string; roleName: string; avatar: string; phone: string }> = {
  sale:  { name: 'កែវ កុលយុត',  roleName: 'Sale',          avatar: '/sale_profile.jpg',       phone: '+85512345678' },
  admin: { name: 'Admin',        roleName: 'Administrator',  avatar: '/sale.png',               phone: '' },
  depot: { name: 'ខាណាក់7777',   roleName: 'Depot',          avatar: '/depot_profile.webp',     phone: '+85517600100' },
};

export default function AccountPage() {
  const router = useRouter();
  const { role, setRole, handleReset, orders, updateOrderStatus } = useApp();
  const [currentRole, setCurrentRole] = useState<string>('sale');

  useEffect(() => {
    const savedRole = localStorage.getItem('kdl_role');
    if (savedRole && ROLE_PROFILES[savedRole]) {
      setCurrentRole(savedRole);
    } else {
      setCurrentRole('sale');
    }
  }, []);

  const profile = ROLE_PROFILES[currentRole] || ROLE_PROFILES.sale;

  // Filter orders by the logged-in user's role and name
  const filteredOrders: OrderData[] = useMemo(() => {
    const filtered = currentRole === 'sale'
      // Sale sees all orders (their own + depot orders to confirm/cancel)
      ? orders
      // Depot sees only their own orders
      : orders.filter(o => o.createdByRole === currentRole && o.createdByName === profile.name);

    return filtered.map(o => ({
      id: o.id,
      date: new Date(o.createdAt).toLocaleDateString('en-US'),
      storeName: o.createdByRole === 'depot' ? (o.createdByName || o.outletName) : o.outletName,
      storePhone: currentRole === 'sale' ? (o.createdByPhone || '') : '',
      status: (o.status === 'rejected' ? 'cancelled' : o.status) as OrderData['status'],
      items: o.items,
      totalCases: o.totalCases,
      totalRingpull: o.totalRingpull || 0,
    }));
  }, [orders, currentRole, profile.name]);

  function handleStatusChange(orderId: string, status: string) {
    updateOrderStatus(orderId, status as any);
  }

  return (
    <AccountScreen
      name={profile.name}
      roleName={profile.roleName}
      avatar={profile.avatar}
      showDistrict={currentRole === 'sale'}
      orders={filteredOrders}
      onUpdateOrderStatus={handleStatusChange}
      readOnly={currentRole === 'depot'}
      salePhone={currentRole === 'depot' ? ROLE_PROFILES.sale.phone : undefined}
      onBack={() => {
        if (currentRole === 'depot') router.push('/depot/order');
        else if (currentRole === 'admin') router.push('/admin');
        else router.push('/outlet');
      }}
      onGoHome={() => {
        if (currentRole === 'depot') router.push('/depot/order');
        else if (currentRole === 'admin') router.push('/admin');
        else router.push('/outlet');
      }}
      onLogout={() => { handleReset(); setRole('sale'); setCurrentRole('sale'); router.push('/'); }}
    />
  );
}
