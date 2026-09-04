'use client';

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { Outlet } from '@/lib/types';
import { OUTLET_DATA } from '@/lib/outletData';
import { calculateFreeQty } from '@/lib/promotions';

export interface Order {
  id: string;
  outletName: string;
  outletArea: string;
  items: { name: string; qty: number; freeQty?: number }[];
  totalCases: number;
  totalRingpull: number;
  status: 'pending' | 'accepted' | 'completed' | 'rejected' | 'cancelled';
  createdAt: string;
  telegramMessageId?: number;
  note?: string;
  createdByRole?: string;
  createdByName?: string;
  createdByPhone?: string;
}

interface AppContextValue {
  role: string;
  setRole: (role: string) => void;
  outlets: Outlet[];
  setOutlets: React.Dispatch<React.SetStateAction<Outlet[]>>;
  selectedOutlet: Outlet | null;
  setSelectedOutlet: (o: Outlet | null) => void;
  cart: Record<string, number>;
  freeItems: Record<string, number>;
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'status' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status'], messageId?: number) => void;
  updateOrderNote: (orderId: string, note: string) => void;
  handleQtyChange: (id: string, qty: number) => void;
  handleFreeQtyChange: (id: string, freeQty: number) => void;
  handleReset: () => void;
  handleAddOutlet: (name: string, area: string, phone: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [role, setRoleState] = useState<string>(() => {
    if (typeof window === 'undefined') return 'sale';
    return localStorage.getItem('kdl_role') || 'sale';
  });
  const setRole = useCallback((r: string) => {
    setRoleState(r);
    localStorage.setItem('kdl_role', r);
  }, []);
  const [outlets, setOutlets] = useState<Outlet[]>(() =>
    OUTLET_DATA.map(item => ({
      code: item.code,
      name: item.nameKH || item.nameEN || item.code,
      area: item.district || 'Unknown',
      district: item.district || 'Unknown',
      phone: item.primaryPhone || '',
    }))
  );
  const [selectedOutlet, setSelectedOutletState] = useState<Outlet | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [freeItems, setFreeItems] = useState<Record<string, number>>({});
  const [orders, setOrders] = useState<Order[]>([]);

  // Load from localStorage after mount (avoids hydration mismatch)
  useEffect(() => {
    const savedOutlet = localStorage.getItem('kdl_selected_outlet');
    if (savedOutlet) {
      try { setSelectedOutletState(JSON.parse(savedOutlet)); } catch {}
    }
    const savedCart = localStorage.getItem('kdl_cart');
    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch {}
    }
    const savedFree = localStorage.getItem('kdl_free_items');
    if (savedFree) {
      try { setFreeItems(JSON.parse(savedFree)); } catch {}
    }
    const savedOrders = localStorage.getItem('kdl_orders');
    if (savedOrders) {
      try { setOrders(JSON.parse(savedOrders)); } catch {}
    } else {
      // Seed demo orders for boss testing — heavy on accepted so sale can interact
      const demo: Order[] = [
        // ---- ខាណាក់7777 ----
        {
          id: 'ORD-DEMO-001',
          outletName: 'ខាណាក់7777', outletArea: 'តាខ្មៅ',
          items: [{ name: 'ទឹកកម្ពុជា ១៥០០ ម.ល', qty: 200, freeQty: 75 }],
          totalCases: 200, totalRingpull: 0, status: 'accepted',
          createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
          createdByRole: 'depot', createdByName: 'ខាណាក់7777', createdByPhone: '+85517600100',
        },
        {
          id: 'ORD-DEMO-002',
          outletName: 'ខាណាក់7777', outletArea: 'តាខ្មៅ',
          items: [
            { name: 'ស្រាកម្ពុជា កែង ៦៥០ ម.ល', qty: 100, freeQty: 30 },
            { name: 'IZE Orange 250ml', qty: 50 },
          ],
          totalCases: 150, totalRingpull: 0, status: 'accepted',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          createdByRole: 'depot', createdByName: 'ខាណាក់7777', createdByPhone: '+85517600100',
        },
        {
          id: 'ORD-DEMO-003',
          outletName: 'ខាណាក់7777', outletArea: 'តាខ្មៅ',
          items: [{ name: 'Express Zero Sugar 330ml', qty: 120, freeQty: 36 }],
          totalCases: 120, totalRingpull: 0, status: 'pending',
          createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
          createdByRole: 'depot', createdByName: 'ខាណាក់7777', createdByPhone: '+85517600100',
        },
        {
          id: 'ORD-DEMO-004',
          outletName: 'ខាណាក់7777', outletArea: 'តាខ្មៅ',
          items: [{ name: 'ទឹកកម្ពុជា ៦០០ ម.ល', qty: 300, freeQty: 100 }],
          totalCases: 300, totalRingpull: 0, status: 'completed',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
          createdByRole: 'depot', createdByName: 'ខាណាក់7777', createdByPhone: '+85517600100',
        },
        // ---- ណែត កញ្ចនា ----
        {
          id: 'ORD-DEMO-005',
          outletName: 'ណែត កញ្ចនា', outletArea: 'កណ្ដាលស្ទឹង',
          items: [{ name: 'ទឹកកម្ពុជា ១៥០០ ម.ល', qty: 400, freeQty: 160 }],
          totalCases: 400, totalRingpull: 0, status: 'accepted',
          createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
          createdByRole: 'depot', createdByName: 'ណែត កញ្ចនា', createdByPhone: '+85512600200',
        },
        {
          id: 'ORD-DEMO-006',
          outletName: 'ណែត កញ្ចនា', outletArea: 'កណ្ដាលស្ទឹង',
          items: [
            { name: 'IZE Grape 250ml', qty: 200, freeQty: 60 },
            { name: 'ស្រាកម្ពុជា ឡៃត ៣៣០ ម.ល', qty: 150, freeQty: 45 },
          ],
          totalCases: 350, totalRingpull: 0, status: 'accepted',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
          createdByRole: 'depot', createdByName: 'ណែត កញ្ចនា', createdByPhone: '+85512600200',
        },
        {
          id: 'ORD-DEMO-007',
          outletName: 'ណែត កញ្ចនា', outletArea: 'កណ្ដាលស្ទឹង',
          items: [{ name: 'Express 330ml', qty: 80, freeQty: 20 }],
          totalCases: 80, totalRingpull: 0, status: 'pending',
          createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
          createdByRole: 'depot', createdByName: 'ណែត កញ្ចនា', createdByPhone: '+85512600200',
        },
        {
          id: 'ORD-DEMO-008',
          outletName: 'ណែត កញ្ចនា', outletArea: 'កណ្ដាលស្ទឹង',
          items: [{ name: 'ស្រាកម្ពុជា កែង ៦៥០ ម.ល', qty: 60, freeQty: 15 }],
          totalCases: 60, totalRingpull: 0, status: 'completed',
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
          createdByRole: 'depot', createdByName: 'ណែត កញ្ចនា', createdByPhone: '+85512600200',
        },
      ];
      setOrders(demo);
    }
    // Mark as hydrated AFTER loading data
    setIsHydrated(true);
  }, []);

  const setSelectedOutlet = useCallback((o: Outlet | null) => {
    setSelectedOutletState(o);
    if (o) localStorage.setItem('kdl_selected_outlet', JSON.stringify(o));
    else localStorage.removeItem('kdl_selected_outlet');
  }, []);

  // Only save to localStorage AFTER hydration is complete
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('kdl_cart', JSON.stringify(cart));
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('kdl_free_items', JSON.stringify(freeItems));
    }
  }, [freeItems, isHydrated]);

  const handleQtyChange = useCallback((id: string, qty: number) => {
    setCart(prev => {
      if (qty === 0) {
        const next = { ...prev };
        delete next[id];
        // Also clear free items when qty is 0
        setFreeItems(prevFree => {
          const nextFree = { ...prevFree };
          delete nextFree[id];
          return nextFree;
        });
        return next;
      }
      // Auto-calculate free qty based on promo tiers
      const freeQty = calculateFreeQty(id, qty);
      setFreeItems(prevFree => ({ ...prevFree, [id]: freeQty }));
      return { ...prev, [id]: qty };
    });
  }, []);

  const handleFreeQtyChange = useCallback((id: string, freeQty: number) => {
    setFreeItems(prev => ({ ...prev, [id]: freeQty }));
  }, []);

  const handleReset = useCallback(() => {
    setCart({});
    setFreeItems({});
    setSelectedOutlet(null);
    localStorage.removeItem('kdl_cart');
    localStorage.removeItem('kdl_free_items');
    // Note: NOT clearing kdl_role - role should persist across orders
  }, [setSelectedOutlet]);

  const handleAddOutlet = useCallback((name: string, area: string, phone: string) => {
    const code = Math.floor(9000000 + Math.random() * 900000).toString();
    const newOutlet: Outlet = { name, code, area, district: area, phone: phone.trim() };
    setOutlets(prev => [newOutlet, ...prev]);
    setSelectedOutlet(newOutlet);
  }, [setSelectedOutlet]);

  // Save orders to localStorage
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('kdl_orders', JSON.stringify(orders));
    }
  }, [orders, isHydrated]);

  const addOrder = useCallback((orderData: Omit<Order, 'id' | 'status' | 'createdAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: Order['status'], messageId?: number) => {
    setOrders(prev => prev.map(o =>
      o.id === orderId ? { ...o, status, ...(messageId && { telegramMessageId: messageId }) } : o
    ));
  }, []);

  const updateOrderNote = useCallback((orderId: string, note: string) => {
    setOrders(prev => prev.map(o =>
      o.id === orderId ? { ...o, note } : o
    ));
  }, []);

  return (
    <AppContext.Provider value={{
      role, setRole,
      outlets, setOutlets,
      selectedOutlet, setSelectedOutlet,
      cart, freeItems, orders, addOrder, updateOrderStatus, updateOrderNote,
      handleQtyChange, handleFreeQtyChange, handleReset, handleAddOutlet,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
