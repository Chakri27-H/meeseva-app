import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

/**
 * Demo session for the login → consent → profile flow.
 *
 * Aadhaar only captures biometrics from age 5, so MeeSeva issues an account of
 * its own from that age. Under-fives have no login and are carried on a family
 * profile (FSC) instead, `needsOwnLogin` is the single place that rule lives.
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
  meesevaId: string
  aadhaarMasked: string
  dob: string
  gender: string
  mobile: string
  address: string
  fscId: string
  loggedInWith: LoginMethod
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

/** The citizen the concept demo signs you in as. */
export const DEMO_CITIZEN: Omit<Citizen, 'loggedInWith'> = {
  name: 'Ramesh Kumar',
  initials: 'RK',
  meesevaId: 'MS-TG-2019-4129',
  aadhaarMasked: 'XXXX XXXX 4129',
  dob: '1988-08-14',
  gender: 'Male',
  mobile: '+91 98xxx xx210',
  address: 'H.No 4-21, Kolanupaka, Yadadri Bhuvanagiri, Telangana 508113',
  fscId: 'FSC-TG-08-0043921',
}

const DEMO_FAMILY: FamilyMember[] = [
  { id: 'f1', name: 'Lakshmi Kumari', relation: 'fsc.rel.spouse', dob: '1992-03-02', aadhaar: 'XXXX XXXX 7781' },
  { id: 'f2', name: 'Anjali Kumari', relation: 'fsc.rel.daughter', dob: '2014-11-19', aadhaar: 'XXXX XXXX 3355' },
  { id: 'f3', name: 'Arjun Kumar', relation: 'fsc.rel.son', dob: '2023-06-05' },
]

type SessionContextValue = {
  user: Citizen | null
  family: FamilyMember[]
  login: (method: LoginMethod) => void
  logout: () => void
  addFamilyMember: (m: Omit<FamilyMember, 'id'>) => void
  removeFamilyMember: (id: string) => void
}

const SessionContext = createContext<SessionContextValue | null>(null)

const USER_KEY = 'meeseva-session'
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
  const [user, setUser] = useState<Citizen | null>(() => readStored<Citizen | null>(USER_KEY, null))
  const [family, setFamily] = useState<FamilyMember[]>(() => readStored<FamilyMember[]>(FAMILY_KEY, DEMO_FAMILY))

  useEffect(() => {
    store(USER_KEY, user)
  }, [user])

  useEffect(() => {
    store(FAMILY_KEY, family)
  }, [family])

  const login = (method: LoginMethod) => setUser({ ...DEMO_CITIZEN, loggedInWith: method })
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
