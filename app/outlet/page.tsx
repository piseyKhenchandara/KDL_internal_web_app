'use client';

import { useRouter } from 'next/navigation';
import OutletScreen from '@/components/OutletScreen';
import { useApp } from '@/lib/AppContext';

export default function OutletPage() {
  const router = useRouter();
  const { outlets, setSelectedOutlet, handleAddOutlet } = useApp();

  return (
    <OutletScreen
      outlets={outlets}
      onSelect={(o) => { setSelectedOutlet(o); router.push('/order'); }}
      onAddOutlet={(name, area, phone) => { handleAddOutlet(name, area, phone); router.push('/order'); }}
      onOpenAccount={() => router.push('/account')}
    />
  );
}
