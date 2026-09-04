import data from './outlet_data.json';

export interface OutletData {
  code: string;
  nameEN: string;
  nameKH: string;
  cycleDays: number | null;
  totalOrders: number;
  lastOrderDate: string;
  daysSinceLastOrder: number;
  overdueBy: number | null;
  lastProducts: string;
  status: 'On track' | 'Overdue' | 'No data';
  salesperson: string;
  district: string;
  primaryPhone?: string;
}



export const OUTLET_DATA: OutletData[] = data as OutletData[];

export function getOutletByCode(code: string): OutletData | undefined {
  return OUTLET_DATA.find((o) => o.code === code);
}

export function getOverdueOutlets(): OutletData[] {
  return OUTLET_DATA.filter((o) => o.status === 'Overdue');
}

export function getOnTrackOutlets(): OutletData[] {
  return OUTLET_DATA.filter((o) => o.status === 'On track');
}

export function getDaysSinceLastOrder(outlet: OutletData): number {
  if (!outlet.lastOrderDate) return 0;
  const lastDate = new Date(outlet.lastOrderDate);
  return Math.floor((Date.now() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
}

export function isOverdue(outlet: OutletData): boolean {
  if (!outlet.cycleDays || !outlet.daysSinceLastOrder) return false;
  return outlet.daysSinceLastOrder > outlet.cycleDays;
}

export function getOverdueDays(outlet: OutletData): number {
  if (!outlet.cycleDays) return 0;
  return Math.max(0, outlet.daysSinceLastOrder - outlet.cycleDays);
}
