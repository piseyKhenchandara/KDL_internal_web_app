export interface Outlet {
  district: string;
  name: string;
  code: string;
  area: string;
  phone?: string;
}

export interface Product {
  id: string;
  cat: 'water' | 'beer' | 'bev' | 'ringpull';
  name: string;
  meta: string;
  price: number;
  img: string;
}

export interface CartItem extends Product {
  qty: number;
  freeQty: number;
}

export type Screen = 'outlet' | 'order' | 'review' | 'confirm' | 'account' | 'roleSelect' | 'depot' | 'history' | 'admin';