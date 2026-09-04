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
  status: 'pending' | 'accepted' | 'completed' | 'rejected';
  createdAt: string;
  telegramMessageId?: number;
  note?: string;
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
    localStorage.removeItem('kdl_role');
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
