import { KANDAL_DISTRICTS } from './DistrictContext';

export interface DistrictRow {
  district: string;
  total: number;
  late: number;
}

/**
 * Merge whatever districts came back from real outlet data with the full
 * KANDAL_DISTRICTS list (the same source of truth used by the district
 * filter), so a district with zero outlets still shows up as a gap on the
 * report instead of silently disappearing.
 */
export function withFullKandalCoverage(byDistrict: DistrictRow[]): DistrictRow[] {
  const byName = new Map(byDistrict.map((row) => [row.district.trim().toLowerCase(), row]));

  return KANDAL_DISTRICTS.map((name) => {
    const match = byName.get(name.trim().toLowerCase());
    return {
      district: name,
      total: match?.total ?? 0,
      late: match?.late ?? 0,
    };
  });
}