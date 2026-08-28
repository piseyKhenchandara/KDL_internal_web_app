'use client';

import { useRouter } from 'next/navigation';
import RoleSelectScreen from '@/components/RoleSelectScreen';
import { useApp } from '@/lib/AppContext';

export default function Home() {
  const router = useRouter();
  const { setRole } = useApp();

  const handleSelectRole = (selectedRole: 'depot' | 'sale' | 'admin') => {
    setRole(selectedRole);
    if (selectedRole === 'depot') router.push('/depot');
    else if (selectedRole === 'admin') router.push('/admin');
    else router.push('/outlet');
  };

  return <RoleSelectScreen onSelectRole={handleSelectRole} />;
}
