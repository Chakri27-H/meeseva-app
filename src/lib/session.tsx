import { createContext, useContext, useState, type ReactNode } from 'react'
import type { CertType } from '@/lib/aadhaar-kyc/certStatusClient'
import type { AadhaarFamilyMember, CertStatusRecord } from '@/lib/aadhaar-kyc/types'

/**
 * Session for the login → consent → profile flow. `login()` is fed a real
 * `Citizen` pulled from the Aadhaar OTP API (see `src/lib/aadhaar-kyc/`) —
 * this module doesn't know anything about that API, it just holds the result.
 * Same for `familyMembers`/`certHits`: the actual getAadhaarDetails/getCertStatus
 * calls live in consent-modal/index.tsx (fired right after OTP success), this
 * module just holds whatever they resolve with.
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

export function SessionProvider({ children }: { children: ReactNode }) {
  // The citizen record carries real PII once login goes through the actual Aadhaar
  // API (name, DOB, address, photo) — kept in memory only, never localStorage, to
  // avoid leaving that data readable by anything that can run script on the page.
  const [user, setUser] = useState<Citizen | null>(null)
  const [familyMembers, setFamilyMembers] = useState<AadhaarFamilyMember[] | null>(null)
  const [certHits, setCertHits] = useState<CertHit[] | null>(null)

  const login = (citizen: Citizen) => setUser(citizen)
  const logout = () => {
    setUser(null)
    setFamilyMembers(null)
    setCertHits(null)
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
