import axios from 'axios'
import { AadhaarApiError } from './client'
import type { CertStatusResponse } from './types'

/**
 * Client for the MeesevaRESTAPIServices "certificate status by Aadhaar"
 * family (ts.meeseva.telangana.gov.in) — one REST method per certificate
 * type, all POST + same query-string credentials, per the "Get Certificate
 * By Aadhaar (One Portal)" reference doc.
 *
 * These credentials are the ONEPORTAL service account from that doc. They
 * ride along in a query string on every request this browser-side client
 * makes, which means they end up readable in the shipped JS bundle and in
 * any network log — fine for this dummy page, not something to ship as-is
 * to a real deployment without moving the call server-side. Pulled from
 * env (.env.local, untracked) rather than hardcoded so they at least don't
 * sit in plain sight in source control.
 */

const DEV_PROXY_BASE = '/ts-gov-api/MeesevaRESTAPIServices/api'
const DIRECT_BASE = 'https://ts.meeseva.telangana.gov.in/MeesevaRESTAPIServices/api'

const configuredBase = import.meta.env.VITE_MEESEVA_CERT_API_BASE as string | undefined
const baseURL = configuredBase ?? (import.meta.env.DEV ? DEV_PROXY_BASE : DIRECT_BASE)

const AUTH_PARAMS = {
  _UserId: import.meta.env.VITE_MEESEVA_CERT_USER_ID as string,
  _Password: import.meta.env.VITE_MEESEVA_CERT_PASSWORD as string,
}

const client = axios.create({ baseURL, timeout: 15_000 })

export type CertType = 'income' | 'agriIncome' | 'residence' | 'ews' | 'ebc' | 'obc' | 'caste'

/** One entry per certificate type: the REST method name and doc's sample Aadhaar numbers. */
export const CERT_TYPES: { key: CertType; label: string; method: string; samples: string[] }[] = [
  { key: 'income', label: 'Income', method: 'GetIncomeStatusDetailsbyAadhaar', samples: ['825244062940', '230676798428', '325925195914'] },
  { key: 'agriIncome', label: 'Agriculture Income', method: 'GetAgriIncomeStatusDetailsbyAadhaar', samples: ['215986650770', '240967275511', '567325957414'] },
  { key: 'residence', label: 'Residence', method: 'GetResidenceStatusDetailsbyAadhaar', samples: ['240967275511'] },
  { key: 'ews', label: 'EWS', method: 'GetEWSStatusDetailsbyAadhaar', samples: ['240967275511'] },
  // { key: 'ebc', label: 'EBC', method: 'GetEBCStatusDetailsbyAadhaar', samples: ['952826069486', '745262225259', '509900175386'] },
  // { key: 'obc', label: 'OBC', method: 'GetOBCStatusDetailsbyAadhaar', samples: ['278857866557', '524676896111', '280992847477'] },
  { key: 'caste', label: 'Caste', method: 'GetCasteStatusDetailsbyAadhaar', samples: ['595240810797', '578347027010', '817501292920'] },
]

/** Looks up certificate status for one type + Aadhaar number. Empty `Response` array means no record found — not an error. */
export async function getCertStatus(type: CertType, aadhaarNo: string): Promise<CertStatusResponse> {
  const entry = CERT_TYPES.find((c) => c.key === type)
  if (!entry) throw new AadhaarApiError('Unknown certificate type.', { retryable: false })

  let response
  try {
    response = await client.post<CertStatusResponse>(`/${entry.method}`, { AadhaarNo: aadhaarNo }, { params: AUTH_PARAMS })
  } catch (err) {
    throw new AadhaarApiError('Could not reach the certificate status service.', { retryable: true, cause: err })
  }
  return response.data
}

/** Decodes the base64 `Certificate` field into a Blob URL for viewing/downloading as a PDF. */
export function certificateToPdfUrl(base64: string): string {
  const bytes = atob(base64)
  const buffer = new Uint8Array(bytes.length)
  for (let i = 0; i < bytes.length; i++) buffer[i] = bytes.charCodeAt(i)
  return URL.createObjectURL(new Blob([buffer], { type: 'application/pdf' }))
}
