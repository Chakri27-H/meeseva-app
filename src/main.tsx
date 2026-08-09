import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { LanguageProvider } from '@/lib/i18n'
import { AccessibilityProvider } from '@/lib/a11y'
import { SessionProvider } from '@/lib/session'
import { ToastProvider } from '@/lib/toast'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <AccessibilityProvider>
          <SessionProvider>
            <ToastProvider>
              <App />
            </ToastProvider>
          </SessionProvider>
        </AccessibilityProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
