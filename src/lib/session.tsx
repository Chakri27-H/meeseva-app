import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { CertType } from '@/lib/aadhaar-kyc/certStatusClient'
import type { AadhaarFamilyMember, CertStatusRecord } from '@/lib/aadhaar-kyc/types'

/**
 * Session for the login → consent → profile flow. `login()` is fed a real
 * `Citizen` pulled from the Aadhaar OTP API (see `src/lib/aadhaar-kyc/`) —
 * this module doesn't know anything about that API, it just holds the result.
 * Same for `familyMembers`/`certHits`: the actual getAadhaarDetails/getCertStatus
 * calls live in consent-modal/index.tsx (fired right after OTP success), this
 * module just holds whatever they resolve with.
 *
 * Mirrored to sessionStorage (never localStorage) so a page refresh doesn't
 * force a citizen to redo the whole OTP flow — sessionStorage is per-tab and
 * disappears when the tab/window closes, which is the deliberate boundary
 * here. logout() removes the stored copy explicitly, not just the in-memory
 * state, so nothing outlives an explicit sign-out either.
 */

export type LoginMethod = 'aadhaar' | 'password'

/** One certificate-status hit, tagged with which CERT_TYPES entry it came from. */
export type CertHit = { type: CertType; label: string; record: CertStatusRecord }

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

type SessionContextValue = {
  user: Citizen | null
  login: (citizen: Citizen) => void
  logout: () => void
  /** null = not fetched yet; [] = fetched, none found */
  familyMembers: AadhaarFamilyMember[] | null
  setFamilyMembers: (members: AadhaarFamilyMember[]) => void
  certHits: CertHit[] | null
  setCertHits: (hits: CertHit[]) => void
}

const SessionContext = createContext<SessionContextValue | null>(null)

const SESSION_KEY = 'meeseva-session'

type StoredSession = {
  user: Citizen | null
  familyMembers: AadhaarFamilyMember[] | null
  certHits: CertHit[] | null
}

function readStoredSession(): StoredSession {
  const empty: StoredSession = { user: null, familyMembers: null, certHits: null }
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    return raw ? { ...empty, ...(JSON.parse(raw) as StoredSession) } : empty
  } catch {
    return empty
  }
}

function writeStoredSession(session: StoredSession) {
  try {
    if (session.user) sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
    else sessionStorage.removeItem(SESSION_KEY)
  } catch {
    /* ignore */
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Citizen | null>(() => readStoredSession().user)
  const [familyMembers, setFamilyMembers] = useState<AadhaarFamilyMember[] | null>(
    () => readStoredSession().familyMembers,
  )
  const [certHits, setCertHits] = useState<CertHit[] | null>(() => readStoredSession().certHits)

  useEffect(() => {
    writeStoredSession({ user, familyMembers, certHits })
  }, [user, familyMembers, certHits])

  const login = (citizen: Citizen) => setUser(citizen)
  const logout = () => {
    setUser(null)
    setFamilyMembers(null)
    setCertHits(null)
    // don't wait for the effect above — a signed-out citizen's data must be
    // gone from storage immediately, not on the next render
    sessionStorage.removeItem(SESSION_KEY)
  }

  return (
    <SessionContext.Provider
      value={{ user, login, logout, familyMembers, setFamilyMembers, certHits, setCertHits }}
    >
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used within SessionProvider')
  return ctx
}
