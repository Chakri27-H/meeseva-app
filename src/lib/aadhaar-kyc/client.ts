import axios, { AxiosError, type AxiosInstance } from 'axios'
import type { CheckOtpResponse, GenerateOtpResponse } from './types'

/**
 * Client for the MeeSeva Aadhaar OTP Authentication API
 * (meeseva.telangana.gov.in/smsmeesevarest/api/*).
 *
 * In dev, requests go through the Vite proxy (`/gov-api`, see vite.config.ts)
 * so the browser sees a same-origin request and CORS never enters the
 * picture — Vite's Node server makes the real call. In production there's no
 * such proxy unless `VITE_AADHAAR_API_BASE` points at one; calling the gov
 * endpoint directly from a deployed static site will only work if that
 * backend allows the deployed origin, which hasn't been verified.
 */

const DEV_PROXY_BASE = '/gov-api/smsmeesevarest/api'
const DIRECT_BASE = 'https://meeseva.telangana.gov.in/smsmeesevarest/api'

const configuredBase = import.meta.env.VITE_AADHAAR_API_BASE as string | undefined
const baseURL = configuredBase ?? (import.meta.env.DEV ? DEV_PROXY_BASE : DIRECT_BASE)

export class AadhaarApiError extends Error {
  /** whether a retry is worth attempting (network/timeout/5xx) vs a terminal failure */
  retryable: boolean
  /** the API's own error code, when it responded with one (e.g. Generationotp/checkotp `err`) */
  code?: string

  constructor(message: string, options: { retryable: boolean; code?: string; cause?: unknown }) {
    super(message, { cause: options.cause })
    this.name = 'AadhaarApiError'
    this.retryable = options.retryable
    this.code = options.code
  }
}

function createInstance(): AxiosInstance {
  const instance = axios.create({ baseURL, timeout: 15_000 })

  instance.interceptors.request.use((config) => {
    // method + path only — never log request bodies, they carry Aadhaar numbers and OTPs
    console.debug(`[aadhaar-api] → ${config.method?.toUpperCase()} ${config.url}`)
    return config
  })

  instance.interceptors.response.use(
    (response) => {
      console.debug(`[aadhaar-api] ← ${response.status} ${response.config.url}`)
      return response
    },
    (error: AxiosError) => {
      const status = error.response?.status
      const retryable = !error.response || status === undefined || status >= 500
      const message = !error.response
        ? 'Could not reach the Aadhaar verification service.'
        : `Aadhaar verification service returned an error (${status}).`
      console.debug(`[aadhaar-api] ✗ ${error.config?.url} — ${message}`)
      return Promise.reject(new AadhaarApiError(message, { retryable, cause: error }))
    },
  )

  return instance
}

const client = createInstance()

/** Retries only network/timeout/5xx failures — never an application-level rejection. */
async function withRetry<T>(fn: () => Promise<T>, retries = 2, baseDelayMs = 500): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn()
    } catch (err) {
      const retryable = err instanceof AadhaarApiError && err.retryable
      if (!retryable || attempt >= retries) throw err
      await new Promise((resolve) => setTimeout(resolve, baseDelayMs * 2 ** attempt))
    }
  }
}

/** Step 1: exchange an Aadhaar number for the one-time key the next two calls need. */
export async function generateKey(aadharno: string): Promise<string> {
  const response = await withRetry(() => client.post('/keyGeneration.htm', { aadharno }))
  const key = typeof response.data === 'string' ? response.data.trim() : String(response.data ?? '').trim()
  if (!key) {
    throw new AadhaarApiError('The Aadhaar verification service did not return a valid key.', { retryable: false })
  }
  return key
}

/** Step 2: triggers the actual OTP SMS; returns the transaction id (`txn`) step 3 needs. */
export async function generateOtp(aadharno: string, key: string): Promise<GenerateOtpResponse> {
  const response = await withRetry(() =>
    client.post<GenerateOtpResponse>('/Generationotp.htm', { aadharno, key }),
  )
  const data = response.data
  if (data.err !== '000' || !/^y$/i.test(data.ret)) {
    throw new AadhaarApiError(data.errdesc || 'Could not send the OTP. Please try again.', {
      retryable: false,
      code: data.err,
    })
  }
  return data
}

/** Step 3: verifies the OTP the citizen entered and returns the signed KYC envelope. */
export async function checkOtp(
  aadharno: string,
  key: string,
  txn: string,
  otp: string,
): Promise<CheckOtpResponse> {
  const response = await withRetry(() =>
    client.post<CheckOtpResponse>('/checkotp.htm', { aadharno, key, txtno: txn, otp }),
  )
  const data = response.data
  if (data.err !== '000' || !/^y$/i.test(data.ret)) {
    throw new AadhaarApiError(data.errdesc || 'That OTP is incorrect or has expired.', {
      retryable: false,
      code: data.err,
    })
  }
  return data
}
