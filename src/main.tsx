import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import { LanguageProvider } from '@/lib/i18n'
import { AccessibilityProvider } from '@/lib/a11y'
import { SessionProvider } from '@/lib/session'
import { ToastProvider } from '@/lib/toast'
import { ConsentModalProvider } from '@/lib/consent-modal'
import { queryClient } from '@/lib/query-client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <AccessibilityProvider>
            <SessionProvider>
              <ToastProvider>
                <ConsentModalProvider>
                  <App />
                </ConsentModalProvider>
              </ToastProvider>
            </SessionProvider>
          </AccessibilityProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
