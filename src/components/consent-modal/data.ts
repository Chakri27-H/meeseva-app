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

/** Shared `<select>` styling — matches TextField's input so the two sit consistently in a form. */
export const SELECT_CLASS =
  'w-full rounded-lg border-[1.5px] border-border px-4 py-3.5 text-[15px] text-ink outline-none transition-all focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground'
