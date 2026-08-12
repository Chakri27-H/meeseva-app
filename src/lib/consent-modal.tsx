import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { ConsentModal } from '@/components/consent-modal'

type ConsentContextValue = {
  openConsent: (service?: string) => void
  closeConsent: () => void
}

const ConsentContext = createContext<ConsentContextValue | null>(null)

export function ConsentModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({ open: false, service: '' })

  const openConsent = useCallback((service = '') => {
    setState({ open: true, service })
  }, [])

  const closeConsent = useCallback(() => {
    setState({ open: false, service: '' })
  }, [])

  return (
    <ConsentContext.Provider value={{ openConsent, closeConsent }}>
      {children}
      <ConsentModal open={state.open} service={state.service} onClose={closeConsent} />
    </ConsentContext.Provider>
  )
}

export function useConsentModal() {
  const ctx = useContext(ConsentContext)
  if (!ctx) throw new Error('useConsentModal must be used within ConsentModalProvider')
  return ctx
}
