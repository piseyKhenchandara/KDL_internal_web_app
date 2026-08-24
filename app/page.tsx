'use client';

import { useState, useCallback, useEffect } from 'react';
import { Outlet, Screen } from '@/lib/types';
import { PRODUCTS } from '@/lib/data';
import { OUTLET_DATA } from '@/lib/outletData';
import OutletScreen from '@/components/OutletScreen';
import OrderScreen from '@/components/OrderScreen';
import ReviewScreen from '@/components/ReviewScreen';
import ConfirmScreen from '@/components/ConfirmScreen';
import AccountScreen from '@/components/AccountScreen';
import RoleSelectScreen from '@/components/RoleSelectScreen';
import DepotScreen from '@/components/DepotScreen';
import styles from './page.module.css';
import { DistrictProvider } from '@/lib/DistrictContext';

function getRoleFromUrl(): string {
  if (typeof window === 'undefined') return 'sale';
  const params = new URLSearchParams(window.location.search);
  return params.get('role') || 'sale';
}

export default function Home() {
  const [role, setRole] = useState<string>('sale');
  const [screen, setScreen] = useState<Screen>('outlet');
  
  // Map OUTLET_DATA to Outlet type
  const [outlets, setOutlets] = useState<Outlet[]>(() => {
    return OUTLET_DATA.map(item => ({
      code: item.code,
      name: item.nameEN || item.nameKH || item.code,
      area: item.district || 'Unknown',
      // Include other fields if your Outlet type supports them
    }));
  });
  
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kdl_selected_outlet');
      if (saved) {
        try { return JSON.parse(saved); } catch {}
      }
    }
    return null;
  });
  const [cart, setCart] = useState<Record<string, number>>({});

  // Get role from URL on mount
  useEffect(() => {
    setRole(getRoleFromUrl());
  }, []);

  // Persist selected outlet
  useEffect(() => {
    if (selectedOutlet) {
      localStorage.setItem('kdl_selected_outlet', JSON.stringify(selectedOutlet));
    } else {
      localStorage.removeItem('kdl_selected_outlet');
    }
  }, [selectedOutlet]);

  // Set initial screen based on role
  useEffect(() => {
    if (role === 'depot') {
      setScreen('depot');
    } else {
      setScreen('outlet');
    }
  }, [role]);

  const handleSelectOutlet = useCallback((o: Outlet) => {
    setSelectedOutlet(o);
    setScreen('order');
  }, []);

  const handleAddOutlet = useCallback((name: string, area: string, _phone: string) => {
    const code = Math.floor(9000000 + Math.random() * 900000).toString();
    const newOutlet: Outlet = { name, code, area };
    setOutlets((prev) => [newOutlet, ...prev]);
    setSelectedOutlet(newOutlet);
    setScreen('order');
  }, []);

  const handleQtyChange = useCallback((id: string, qty: number) => {
    setCart((prev) => {
      if (qty === 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: qty };
    });
  }, []);

  const handleReset = useCallback(() => {
    setCart({});
    setSelectedOutlet(null);
    setScreen('outlet');
  }, []);

  const handleOpenAccount = useCallback(() => {
    setScreen('account');
  }, []);

  const handleCloseAccount = useCallback(() => {
    setScreen('order');
  }, []);

  const handleLogout = useCallback(() => {
    setCart({});
    setSelectedOutlet(null);
    setScreen('roleSelect');
  }, []);

  const handleSelectRole = useCallback((selectedRole: 'depot' | 'sale' | 'admin') => {
    const newRole = selectedRole === 'admin' ? 'sale' : selectedRole;
    setRole(newRole);
    setScreen(newRole === 'depot' ? 'depot' : 'outlet');
    window.history.pushState({}, '', `/?role=${newRole}`);
  }, []);

  const handleDepotConfirm = useCallback(() => {
    setScreen('review');
  }, []);

  const handleDepotOpenAccount = useCallback(() => {
    setScreen('account');
  }, []);

  return (
    <DistrictProvider>
      <div className={styles.stage}>
        <div className={styles.appScreen}>
          {screen === 'outlet' && (
            <OutletScreen
              outlets={outlets}
              onSelect={handleSelectOutlet}
              onAddOutlet={handleAddOutlet}
              onOpenAccount={handleOpenAccount}
            />
          )}
          {screen === 'order' && (
            <OrderScreen
              outlet={selectedOutlet}
              products={PRODUCTS}
              outlets={outlets}
              cart={cart}
              onQtyChange={handleQtyChange}
              onBack={() => setScreen('outlet')}
              onChangeOutlet={handleSelectOutlet}
              onGoReview={() => setScreen('review')}
            />
          )}
          {screen === 'review' && (
            <ReviewScreen
              outlet={selectedOutlet}
              cart={cart}
              products={PRODUCTS}
              onBack={() => setScreen('order')}
              onConfirm={() => setScreen('confirm')}
            />
          )}
          {screen === 'confirm' && (
            <ConfirmScreen
              outlet={selectedOutlet}
              cart={cart}
              products={PRODUCTS}
              onNewOrder={handleReset}
            />
          )}
          {screen === 'account' && (
            <AccountScreen
              onBack={handleCloseAccount}
              onGoHome={() => setScreen('outlet')}
              onLogout={handleLogout}
            />
          )}
          {screen === 'roleSelect' && (
            <RoleSelectScreen onSelectRole={handleSelectRole} />
          )}
          {screen === 'depot' && (
            <DepotScreen
              products={PRODUCTS}
              cart={cart}
              onQtyChange={handleQtyChange}
              onConfirm={handleDepotConfirm}
              onOpenAccount={handleDepotOpenAccount}
              depotName="Depot"
            />
          )}
        </div>
      </div>
    </DistrictProvider>
  );
}