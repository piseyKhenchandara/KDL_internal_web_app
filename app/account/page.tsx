'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import AccountScreen from '@/components/AccountScreen';
import { useApp } from '@/lib/AppContext';

const ROLE_PROFILES: Record<string, { name: string; roleName: string; avatar: string; phone: string }> = {
  sale:  { name: 'កែវ កុលយុត',  roleName: 'Sale',   avatar: '/sale_profile.jpg', phone: '012 345 678' },
  admin: { name: 'Admin',     roleName: 'Administrator', avatar: '/sale.png', phone: '012 000 000' },
  depot: { name: 'បងសុភាព',     roleName: 'Depot',   avatar: '/depot_profile.webp', phone: '012 111 222' },
};

export default function AccountPage() {
  const router = useRouter();
  const { role, setRole, handleReset, orders, updateOrderStatus } = useApp();
  const [mounted, setMounted] = useState(false);

  // Wait for mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    // Clear old orders with duplicate IDs from localStorage
    localStorage.removeItem('kdl_orders');
  }, []);

  // Use default profile until mounted to prevent hydration error
  const profile = mounted ? (ROLE_PROFILES[role] ?? ROLE_PROFILES.sale) : ROLE_PROFILES.sale;

  return (
    <AccountScreen
      {...profile}
      showDistrict={role !== 'depot'}
      orders={orders}
      onUpdateStatus={updateOrderStatus}
      onBack={() => router.push(role === 'depot' ? '/depot' : role === 'admin' ? '/admin' : '/outlet')}
      onGoHome={() => router.push(role === 'depot' ? '/depot' : role === 'admin' ? '/admin' : '/outlet')}
      onLogout={() => { handleReset(); setRole('sale'); router.push('/'); }}
    />
  );
}
