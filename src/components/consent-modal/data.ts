export const CONSENT_ITEMS = [
  { tKey: 'consent.item1.t', sKey: 'consent.item1.s', on: true },
  { tKey: 'consent.item2.t', sKey: 'consent.item2.s', on: true },
  { tKey: 'consent.item4.t', sKey: 'consent.item4.s', on: false },
  { tKey: 'consent.item5.t', sKey: 'consent.item5.s', on: false },
]

export const FETCH_KEYS = ['consent.fetch.l1', 'consent.fetch.l2', 'consent.fetch.l3', 'consent.fetch.l4', 'consent.fetch.l5']

/** Group a raw Aadhaar entry into 4-4-4, capped at 12 digits. */
export function formatAadhaar(raw: string) {
  const digits = raw.replace(/\D/g, '').slice(0, 12)
  return digits.replace(/(.{4})/g, '$1 ').trim()
}
