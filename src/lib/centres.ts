/**
 * Authorized Service Providers per district, as published on the official
 * MeeSeva portal (meeseva.telangana.gov.in → Authorized Service Provider).
 *
 * GOVT / TSTS / TSONLINE / OSS are the operator categories used by the source
 * table; they are reproduced verbatim rather than expanded, since the portal
 * does not define them on that page.
 */

export type CentreRow = {
  /** serial number as printed in the source table */
  sno: number
  district: string
  govt: number
  tsts: number
  tsonline: number
  oss: number
  /** published total; equals govt + tsts + tsonline + oss for every row */
  total: number
}

export const CENTRES: CentreRow[] = [
  { sno: 1, district: 'Adilabad', govt: 1, tsts: 99, tsonline: 7, oss: 4, total: 111 },
  { sno: 2, district: 'Bhadradri Kothagudem', govt: 5, tsts: 80, tsonline: 17, oss: 27, total: 129 },
  { sno: 3, district: 'Hanumakonda', govt: 2, tsts: 89, tsonline: 34, oss: 15, total: 140 },
  { sno: 4, district: 'Hyderabad', govt: 25, tsts: 219, tsonline: 175, oss: 1, total: 420 },
  { sno: 5, district: 'Jagtial', govt: 2, tsts: 176, tsonline: 21, oss: 31, total: 230 },
  { sno: 6, district: 'Jangaon', govt: 1, tsts: 43, tsonline: 10, oss: 21, total: 75 },
  { sno: 7, district: 'Jayashankar Bhupalpally', govt: 0, tsts: 66, tsonline: 11, oss: 20, total: 97 },
  { sno: 8, district: 'Jogulamba Gadwal', govt: 1, tsts: 73, tsonline: 8, oss: 1, total: 83 },
  { sno: 9, district: 'Kamareddy', govt: 2, tsts: 124, tsonline: 12, oss: 43, total: 181 },
  { sno: 10, district: 'Karimnagar', govt: 3, tsts: 127, tsonline: 44, oss: 34, total: 208 },
  { sno: 11, district: 'Khammam', govt: 6, tsts: 113, tsonline: 31, oss: 56, total: 206 },
  { sno: 12, district: 'Kumuram Bheem Asifabad', govt: 1, tsts: 58, tsonline: 2, oss: 11, total: 72 },
  { sno: 13, district: 'Mahabubabad', govt: 1, tsts: 79, tsonline: 15, oss: 37, total: 132 },
  { sno: 14, district: 'Mahabubnagar', govt: 4, tsts: 75, tsonline: 36, oss: 58, total: 173 },
  { sno: 15, district: 'Mancherial', govt: 3, tsts: 115, tsonline: 10, oss: 5, total: 133 },
  { sno: 16, district: 'Medak', govt: 1, tsts: 58, tsonline: 3, oss: 18, total: 80 },
  { sno: 17, district: 'Medchal-Malkajgiri', govt: 16, tsts: 166, tsonline: 96, oss: 20, total: 298 },
  { sno: 18, district: 'Mulugu', govt: 0, tsts: 43, tsonline: 5, oss: 2, total: 50 },
  { sno: 19, district: 'Nagarkurnool', govt: 0, tsts: 124, tsonline: 8, oss: 8, total: 140 },
  { sno: 20, district: 'Nalgonda', govt: 3, tsts: 121, tsonline: 14, oss: 40, total: 178 },
  { sno: 21, district: 'Narayanpet', govt: 0, tsts: 79, tsonline: 1, oss: 0, total: 80 },
  { sno: 22, district: 'Nirmal', govt: 2, tsts: 81, tsonline: 5, oss: 25, total: 113 },
  { sno: 23, district: 'Nizamabad', govt: 5, tsts: 290, tsonline: 25, oss: 50, total: 370 },
  { sno: 24, district: 'Peddapalli', govt: 3, tsts: 110, tsonline: 27, oss: 38, total: 178 },
  { sno: 25, district: 'Rajanna Sircilla', govt: 1, tsts: 78, tsonline: 13, oss: 19, total: 111 },
  { sno: 26, district: 'Ranga Reddy', govt: 6, tsts: 210, tsonline: 68, oss: 40, total: 324 },
  { sno: 27, district: 'Sangareddy', govt: 3, tsts: 127, tsonline: 23, oss: 19, total: 172 },
  { sno: 28, district: 'Siddipet', govt: 1, tsts: 186, tsonline: 10, oss: 39, total: 236 },
  { sno: 29, district: 'Suryapet', govt: 2, tsts: 83, tsonline: 5, oss: 53, total: 143 },
  { sno: 30, district: 'Vikarabad', govt: 0, tsts: 74, tsonline: 4, oss: 54, total: 132 },
  { sno: 31, district: 'Wanaparthy', govt: 1, tsts: 64, tsonline: 13, oss: 17, total: 95 },
  { sno: 32, district: 'Warangal', govt: 4, tsts: 77, tsonline: 16, oss: 29, total: 126 },
  { sno: 33, district: 'Yadadri Bhuvanagiri', govt: 1, tsts: 66, tsonline: 4, oss: 25, total: 96 },
]

export type CentreColumn = 'govt' | 'tsts' | 'tsonline' | 'oss' | 'total'

/** Operator columns in the order the source table prints them. */
export const CENTRE_COLUMNS: { key: CentreColumn; label: string }[] = [
  { key: 'govt', label: 'GOVT' },
  { key: 'tsts', label: 'TSTS' },
  { key: 'tsonline', label: 'TSONLINE' },
  { key: 'oss', label: 'OSS' },
  { key: 'total', label: 'TOTAL' },
]

export type CentreTotals = { govt: number; tsts: number; tsonline: number; oss: number; total: number }

/** Column totals for any subset of rows, so a filtered table can foot itself. */
export function sumCentres(rows: CentreRow[]): CentreTotals {
  return rows.reduce(
    (acc, r) => ({
      govt: acc.govt + r.govt,
      tsts: acc.tsts + r.tsts,
      tsonline: acc.tsonline + r.tsonline,
      oss: acc.oss + r.oss,
      total: acc.total + r.total,
    }),
    { govt: 0, tsts: 0, tsonline: 0, oss: 0, total: 0 },
  )
}

export const CENTRE_TOTALS = sumCentres(CENTRES)

/** Largest district total, used to scale the in-row bars. */
export const CENTRE_MAX = Math.max(...CENTRES.map((r) => r.total))
