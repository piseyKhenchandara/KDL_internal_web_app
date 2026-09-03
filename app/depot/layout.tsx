'use client';

import { useEffect } from 'react';
import { useApp } from '@/lib/AppContext';

export default function DepotLayout({ children }: { children: React.ReactNode }) {
  const { setRole, orders } = useApp();

  useEffect(() => {
    setRole('depot');
  }, [setRole]);

  const latestOrder = orders[0];

  return (
    <>
      {latestOrder && latestOrder.status !== 'pending' && (
        <div style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          padding: '8px 16px',
          textAlign: 'center',
          fontSize: 13,
          fontWeight: 600,
          color: '#fff',
          background: latestOrder.status === 'accepted' ? '#16a34a' : '#ef4444',
        }}>
          {latestOrder.status === 'accepted' ? '[ accepted ] ការកម្មង់ត្រូវបានទទួល' : '[ rejected ] ការកម្មង់ត្រូវបានបដិសេធ'}
        </div>
      )}
      {children}
    </>
  );
}
