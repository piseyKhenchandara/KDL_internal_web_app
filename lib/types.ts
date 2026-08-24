export interface Outlet {
  name: string;
  code: string;
  area: string;
}

export interface Product {
  id: string;
  cat: 'water' | 'beer' | 'bev';
  name: string;
  meta: string;
  price: number;
  img: string;
}

export interface CartItem extends Product {
  qty: number;
}

export type Screen = 'outlet' | 'order' | 'review' | 'confirm' | 'account' | 'roleSelect' | 'depot' | 'history';
