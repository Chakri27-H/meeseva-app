import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

/**
 * Session for the login → consent → profile flow. `login()` is fed a real
 * `Citizen` pulled from the Aadhaar OTP API (see `src/lib/aadhaar-kyc/`) —
 * this module doesn't know anything about that API, it just holds the result.
 *
 * Aadhaar only captures biometrics from age 5, so MeeSeva issues an account of
 * its own from that age. Under-fives have no login and are carried on a family
 * profile (FSC) instead, `needsOwnLogin` is the single place that rule lives.
 * The family list is still demo data — there's no real API for it yet.
 */

export const LOGIN_AGE = 5

export type LoginMethod = 'aadhaar' | 'password'

export type FamilyMember = {
  id: string
  name: string
  /** i18n key (e.g. `fsc.rel.son`) so the label follows the active language */
  relation: string
  /** yyyy-mm-dd */
  dob: string
  aadhaar?: string
}

export type Citizen = {
  name: string
  initials: string
  aadhaarMasked: string
  dob: string
  /** UIDAI's raw code ('M' | 'F' | 'T') — resolved to a label at render time via i18n */
  gender: string
  address: string
  /** kept separately from `address` for display contexts that just want a short place name */
  district?: string
  loggedInWith: LoginMethod
  /** data URI from the Aadhaar KYC photo, when the API returned one */
  photoDataUri?: string
  /** no real source for these once login pulls from the actual Aadhaar API — kept optional */
  meesevaId?: string
  fscId?: string
  mobile?: string
}

/** Whole years between `dob` and today. Returns null for an unparseable date. */
export function ageFromDob(dob: string): number | null {
  const d = new Date(dob)
  if (Number.isNaN(d.getTime())) return null
  const now = new Date()
  let age = now.getFullYear() - d.getFullYear()
  const before =
    now.getMonth() < d.getMonth() || (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())
  if (before) age -= 1
  return age
}

/** The 5-year rule: from age 5 a citizen holds their own MeeSeva credentials. */
export function needsOwnLogin(dob: string): boolean {
  const age = ageFromDob(dob)
  return age !== null && age >= LOGIN_AGE
}

const DEMO_FAMILY: FamilyMember[] = [
  { id: 'f1', name: 'Lakshmi Kumari', relation: 'fsc.rel.spouse', dob: '1992-03-02', aadhaar: 'XXXX XXXX 7781' },
  { id: 'f2', name: 'Anjali Kumari', relation: 'fsc.rel.daughter', dob: '2014-11-19', aadhaar: 'XXXX XXXX 3355' },
  { id: 'f3', name: 'Arjun Kumar', relation: 'fsc.rel.son', dob: '2023-06-05' },
]

type SessionContextValue = {
  user: Citizen | null
  family: FamilyMember[]
  login: (citizen: Citizen) => void
  logout: () => void
  addFamilyMember: (m: Omit<FamilyMember, 'id'>) => void
  removeFamilyMember: (id: string) => void
}

const SessionContext = createContext<SessionContextValue | null>(null)

const FAMILY_KEY = 'meeseva-family'

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function store(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore */
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  // The citizen record carries real PII once login goes through the actual Aadhaar
  // API (name, DOB, address, photo) — kept in memory only, never localStorage, to
  // avoid leaving that data readable by anything that can run script on the page.
  const [user, setUser] = useState<Citizen | null>(null)
  const [family, setFamily] = useState<FamilyMember[]>(() => readStored<FamilyMember[]>(FAMILY_KEY, DEMO_FAMILY))

  useEffect(() => {
    store(FAMILY_KEY, family)
  }, [family])

  const login = (citizen: Citizen) => setUser(citizen)
  const logout = () => setUser(null)

  const addFamilyMember = (m: Omit<FamilyMember, 'id'>) =>
    setFamily((prev) => [...prev, { ...m, id: `f${Date.now()}` }])

  const removeFamilyMember = (id: string) => setFamily((prev) => prev.filter((m) => m.id !== id))

  return (
    <SessionContext.Provider value={{ user, family, login, logout, addFamilyMember, removeFamilyMember }}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used within SessionProvider')
  return ctx
}
