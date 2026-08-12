import { QueryClient } from '@tanstack/react-query'

/**
 * Single QueryClient for the app's whole (small) network surface — the
 * Aadhaar OTP/details/certificate-status calls in src/lib/aadhaar-kyc/.
 * Retries are already handled per-HTTP-call inside those functions
 * (see withRetry in client.ts), so mutations here don't retry again on top.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      retry: false,
    },
  },
})
