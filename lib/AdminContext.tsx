'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

// ── Types ──────────────────────────────────────────────────────────
export interface AdminDistrict {
  id: string;
  name: string;
  createdAt: string;
}

export interface AdminSalePerson {
  id: string;
  name: string;
  password: string;
  district: string;
  createdAt: string;
}

export interface AdminProduct {
  id: string;
  name: string;
  cat: 'water' | 'beer' | 'bev' | 'ringpull';
  meta: string;
  price: number;
  img: string;
  createdAt: string;
}

export interface AdminPromotion {
  id: string;
  title: string;
  description: string;
  productName: string;
  buyQty: number;
  freeQty: number;
  startDate: string;
  endDate: string;
  active: boolean;
  createdAt: string;
}

interface AdminDataContextValue {
  districts: AdminDistrict[];
  salesPeople: AdminSalePerson[];
  products: AdminProduct[];
  promotions: AdminPromotion[];
  addDistrict: (d: Omit<AdminDistrict, 'id' | 'createdAt'>) => void;
  removeDistrict: (id: string) => void;
  addSalePerson: (s: Omit<AdminSalePerson, 'id' | 'createdAt'>) => void;
  removeSalePerson: (id: string) => void;
  addProduct: (p: Omit<AdminProduct, 'id' | 'createdAt'>) => void;
  removeProduct: (id: string) => void;
  addPromotion: (p: Omit<AdminPromotion, 'id' | 'createdAt'>) => void;
  removePromotion: (id: string) => void;
  togglePromotion: (id: string) => void;
}

const AdminDataContext = createContext<AdminDataContextValue | undefined>(undefined);

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [districts, setDistricts] = useState<AdminDistrict[]>([]);
  const [salesPeople, setSalesPeople] = useState<AdminSalePerson[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [promotions, setPromotions] = useState<AdminPromotion[]>([]);

  const addDistrict = (d: Omit<AdminDistrict, 'id' | 'createdAt'>) => {
    setDistricts((prev) => [...prev, { ...d, id: generateId(), createdAt: todayStr() }]);
  };
  const removeDistrict = (id: string) => setDistricts((prev) => prev.filter((d) => d.id !== id));

  const addSalePerson = (s: Omit<AdminSalePerson, 'id' | 'createdAt'>) => {
    setSalesPeople((prev) => [...prev, { ...s, id: generateId(), createdAt: todayStr() }]);
  };
  const removeSalePerson = (id: string) => setSalesPeople((prev) => prev.filter((s) => s.id !== id));

  const addProduct = (p: Omit<AdminProduct, 'id' | 'createdAt'>) => {
    setProducts((prev) => [...prev, { ...p, id: generateId(), createdAt: todayStr() }]);
  };
  const removeProduct = (id: string) => setProducts((prev) => prev.filter((p) => p.id !== id));

  const addPromotion = (p: Omit<AdminPromotion, 'id' | 'createdAt'>) => {
    setPromotions((prev) => [...prev, { ...p, id: generateId(), createdAt: todayStr() }]);
  };
  const removePromotion = (id: string) => setPromotions((prev) => prev.filter((p) => p.id !== id));
  const togglePromotion = (id: string) =>
    setPromotions((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));

  return (
    <AdminDataContext.Provider
      value={{
        districts,
        salesPeople,
        products,
        promotions,
        addDistrict,
        removeDistrict,
        addSalePerson,
        removeSalePerson,
        addProduct,
        removeProduct,
        addPromotion,
        removePromotion,
        togglePromotion,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) throw new Error('useAdminData must be used within AdminDataProvider');
  return ctx;
}
