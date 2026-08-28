'use client';

import { useRouter } from 'next/navigation';
import AccountScreen from '@/components/AccountScreen';
import { useApp } from '@/lib/AppContext';

const ROLE_PROFILES: Record<string, { name: string; roleName: string; avatar: string; phone: string }> = {
  sale:  { name: 'Sale Rep',  roleName: 'Sales',         avatar: '/sale.png', phone: '012 345 678' },
  admin: { name: 'Admin',     roleName: 'Administrator', avatar: '/sale.png', phone: '012 000 000' },
  depot: { name: 'Depot',     roleName: 'Depot Staff',   avatar: '/sale.png', phone: '012 111 222' },
};

export default function AccountPage() {
  const router = useRouter();
  const { role, setRole, handleReset } = useApp();

  const profile = ROLE_PROFILES[role] ?? ROLE_PROFILES.sale;

  return (
    <AccountScreen
      {...profile}
      showDistrict={role !== 'depot'}
      onBack={() => router.push(role === 'depot' ? '/depot' : role === 'admin' ? '/admin' : '/outlet')}
      onGoHome={() => router.push(role === 'depot' ? '/depot' : role === 'admin' ? '/admin' : '/outlet')}
      onLogout={() => { handleReset(); setRole('sale'); router.push('/'); }}
    />
  );
}
