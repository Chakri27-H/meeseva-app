import axios from 'axios'
import { AadhaarApiError } from './client'
import type { AadhaarDetailsResponse } from './types'

/**
 * Client for the MeeSeva "Get Details by Aadhaar" REST API
 * (meeseva.telangana.gov.in/meesevarest/api/details).
 *
 * Same dev-proxy story as ./client.ts: `/gov-api` targets
 * meeseva.telangana.gov.in in vite.config.ts, so this path rides that same
 * proxy in dev. Production still needs its own resolution.
 */

const DEV_PROXY_BASE = '/gov-api/meesevarest/api'
const DIRECT_BASE = 'https://meeseva.telangana.gov.in/meesevarest/api'

const configuredBase = import.meta.env.VITE_MEESEVA_DETAILS_API_BASE as string | undefined
const baseURL = configuredBase ?? (import.meta.env.DEV ? DEV_PROXY_BASE : DIRECT_BASE)

const client = axios.create({ baseURL, timeout: 15_000 })

/** Looks up a citizen (and their family) by Aadhaar number. No OTP — the endpoint itself needs none. */
export async function getAadhaarDetails(aadhaarNo: string): Promise<AadhaarDetailsResponse> {
  let response
  try {
    response = await client.get<AadhaarDetailsResponse>('/details', { params: { aadhaarNo } })
  } catch (err) {
    throw new AadhaarApiError('Could not reach the details service.', { retryable: true, cause: err })
  }
  const data = response.data
  if (data.errorCode !== '000') {
    throw new AadhaarApiError(data.errorDesc || 'No details found for that Aadhaar number.', {
      retryable: false,
      code: data.errorCode,
    })
  }
  return data
}
