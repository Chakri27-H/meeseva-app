import type { Citizen, LoginMethod } from '@/lib/session'
import type { KycResData } from './types'

/** "30-06-1977" (UIDAI's DD-MM-YYYY) → "1977-06-30" (ISO, what the rest of the app expects). */
function dobToIso(dob: string): string {
  const [day, month, year] = dob.split('-')
  if (!day || !month || !year) return dob
  return `${year}-${month}-${day}`
}

/** "940695245439" → "XXXX XXXX 5439" — the full number is never kept past this call. */
export function maskAadhaar(uid: string): string {
  const digits = uid.replace(/\D/g, '')
  const last4 = digits.slice(-4)
  return `XXXX XXXX ${last4}`
}

/** First letters of the first two words of the name, e.g. "Ponduru Siva Appa Rao" → "PS". */
function initialsFromName(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  return words
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

/** Joins the UIDAI address parts into one display string, skipping duplicates and gaps. */
function formatAddress(poa: KycResData['poa']): string {
  const cityOrTown = poa.dist && poa.vtc && poa.vtc === poa.dist ? undefined : poa.vtc
  const parts = [poa.house, poa.street, poa.lm, poa.loc, cityOrTown, poa.subdist, poa.dist, poa.state]
  const line = parts.filter(Boolean).join(', ')
  return poa.pc ? `${line} - ${poa.pc}` : line
}

/** Builds the app's Citizen record from a decoded checkotp.htm KYC response. */
export function mapKycToCitizen(kyc: KycResData, loggedInWith: LoginMethod): Citizen {
  return {
    name: kyc.poi.name,
    initials: initialsFromName(kyc.poi.name),
    aadhaarMasked: maskAadhaar(kyc.uid),
    dob: dobToIso(kyc.poi.dob),
    gender: kyc.poi.gender,
    address: formatAddress(kyc.poa),
    district: kyc.poa.dist,
    photoDataUri: kyc.photoDataUri,
    loggedInWith,
  }
}
