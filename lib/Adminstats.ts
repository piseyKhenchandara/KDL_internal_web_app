// lib/adminStats.ts
//
// Mock stats layer for the Admin dashboard.
// This computes "late / on track" outlet status the same way KDL_bot's
// cron does (avg days-between-orders vs days since last order), and
// aggregates today's product sales in កេស (case) units.
//
// Everything here is generated from your existing OUTLET_DATA / PRODUCTS
// so the UI works today with zero backend. Once you have a real orders
// API, swap `getAdminStats()` for a fetch and delete the mock generators
// below — the component only depends on the AdminStats shape.

import { Outlet, Product } from './types';

export type OutletStatus = 'late' | 'onTrack' | 'dueSoon';

export interface OutletStat {
  code: string;
  name: string;
  district: string;
  status: OutletStatus;
  daysSinceLastOrder: number;
  avgCycleDays: number;
}

export interface ProductSoldToday {
  id: string;
  name: string;
  cat: 'water' | 'beer' | 'bev' | 'ringpull';
  qty: number; // in កេស
}

export interface AdminStats {
  totalOutlets: number;
  lateCount: number;
  onTrackCount: number;
  dueSoonCount: number;
  byDistrict: { district: string; total: number; late: number }[];
  outletStats: OutletStat[];
  productsSoldToday: ProductSoldToday[];
  totalCasesToday: number;
}

// --- deterministic pseudo-random so numbers don't jump around on re-render ---
function seededRandom(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return ((h >>> 0) % 1000) / 1000;
}

function statusFor(daysSince: number, avgCycle: number): OutletStatus {
  if (daysSince > avgCycle) return 'late';
  if (daysSince >= avgCycle - 1) return 'dueSoon';
  return 'onTrack';
}

export function getAdminStats(
  outlets: Outlet[],
  products: Product[]
): AdminStats {
  const outletStats: OutletStat[] = outlets.map((o) => {
    const r1 = seededRandom(o.code + 'cycle');
    const r2 = seededRandom(o.code + 'since');
    const avgCycleDays = 3 + Math.round(r1 * 7); // 3–10 day typical cycle
    const daysSinceLastOrder = Math.round(r2 * (avgCycleDays + 6)); // some overdue, some fresh
    return {
      code: o.code,
      name: o.name,
      district: o.area || 'Unknown',
      status: statusFor(daysSinceLastOrder, avgCycleDays),
      daysSinceLastOrder,
      avgCycleDays,
    };
  });

  const lateCount = outletStats.filter((s) => s.status === 'late').length;
  const dueSoonCount = outletStats.filter((s) => s.status === 'dueSoon').length;
  const onTrackCount = outletStats.length - lateCount - dueSoonCount;

  const districtMap = new Map<string, { total: number; late: number }>();
  for (const s of outletStats) {
    const entry = districtMap.get(s.district) || { total: 0, late: 0 };
    entry.total += 1;
    if (s.status === 'late') entry.late += 1;
    districtMap.set(s.district, entry);
  }
  const byDistrict = Array.from(districtMap.entries())
    .map(([district, v]) => ({ district, ...v }))
    .sort((a, b) => b.late - a.late);

  // Mock "today's orders": pick a subset of outlets that aren't late,
  // each buying a few random products in case quantities.
  const productsSoldToday: ProductSoldToday[] = products.map((p) => {
    let qty = 0;
    outlets.forEach((o, i) => {
      const ordered = seededRandom(o.code + p.id + 'today') > 0.55;
      if (ordered) {
        const r = seededRandom(o.code + p.id + 'qty');
        qty += 1 + Math.round(r * 24); // 1–25 កេស per outlet per product
      }
    });
    return { id: p.id, name: p.name, cat: p.cat, qty };
  });

  const totalCasesToday = productsSoldToday.reduce((sum, p) => sum + p.qty, 0);

  return {
    totalOutlets: outlets.length,
    lateCount,
    onTrackCount,
    dueSoonCount,
    byDistrict,
    outletStats: outletStats.sort((a, b) => b.daysSinceLastOrder - a.daysSinceLastOrder),
    productsSoldToday: productsSoldToday.sort((a, b) => b.qty - a.qty),
    totalCasesToday,
  };
}