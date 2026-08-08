import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { useSession } from '@/lib/session'
import { CONSENT_ITEMS, FETCH_KEYS } from './data'
import { StepDots } from './step-dots'
import { LoginStep } from './login-step'
import { ConsentStep } from './consent-step'
import { FetchStep } from './fetch-step'
import { DoneStep } from './done-step'

export function ConsentModal({ open, service, onClose }: { open: boolean; service: string; onClose: () => void }) {
  const { t } = useLang()
  const [step, setStep] = useState(0)
  const [checks, setChecks] = useState(CONSENT_ITEMS.map((c) => c.on))
  const [fetched, setFetched] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)

  /* --- login step --------------------------------------------------------
     Citizens authenticate with Aadhaar + OTP, which is what lets MeeSeva pull
     their records. --- */
  const { login } = useSession()
  const [aadhaar, setAadhaar] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [loginError, setLoginError] = useState('')

  /** digits only, max 12, displayed in 4-4-4 groups */
  const aadhaarDigits = aadhaar.replace(/\D/g, '')

  // reset on open: adjust state during render rather than reacting to it after
  // the fact in an effect (see https://react.dev/learn/you-might-not-need-an-effect)
  const [prevOpen, setPrevOpen] = useState(open)
  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) {
      setStep(0)
      setChecks(CONSENT_ITEMS.map((c) => c.on))
      setFetched(0)
      setAadhaar('')
      setOtpSent(false)
      setOtp('')
      setLoginError('')
    }
  }

  function sendOtp() {
    if (aadhaarDigits.length !== 12) {
      setLoginError(t('login.aadhaar.err'))
      return
    }
    setLoginError('')
    setOtpSent(true)
  }

  function submitLogin() {
    if (aadhaarDigits.length !== 12) {
      setLoginError(t('login.aadhaar.err'))
      return
    }
    if (otp.replace(/\D/g, '').length !== 6) {
      setLoginError(t('login.otp.err'))
      return
    }

    setLoginError('')
    login('aadhaar')
    setStep(1)
  }

  // fetch animation on step 2 (fetched is reset to 0 where step is set to 2)
  useEffect(() => {
    if (step !== 2) return
    let i = 0
    const t = setInterval(() => {
      i += 1
      setFetched(i)
      if (i >= FETCH_KEYS.length) {
        clearInterval(t)
        setTimeout(() => setStep(3), 500)
      }
    }, 520)
    return () => clearInterval(t)
  }, [step])

  // escape to close
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(1,30,20,0.62)] p-5 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Pull My Data consent"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-[540px] overflow-auto rounded-2xl bg-card shadow-[0_40px_90px_rgba(0,0,0,0.45)]"
        style={{ animation: 'meeseva-fade-up 0.32s cubic-bezier(0.22,1,0.36,1)' }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-navy px-7 py-5 text-white">
          <h3 className="text-[17px] font-semibold text-white">{t('consent.title')}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('consent.close')}
            className="text-2xl leading-none opacity-85 transition-all hover:rotate-90 hover:opacity-100"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-7">
          <StepDots step={step} />

          {step === 0 && (
            <LoginStep
              aadhaar={aadhaar}
              setAadhaar={setAadhaar}
              otpSent={otpSent}
              otp={otp}
              setOtp={setOtp}
              loginError={loginError}
              onChangeNumber={() => {
                setOtpSent(false)
                setOtp('')
                setLoginError('')
              }}
              onSendOtp={sendOtp}
              onSubmit={submitLogin}
            />
          )}

          {step === 1 && (
            <ConsentStep
              service={service}
              checks={checks}
              setChecks={setChecks}
              onContinue={() => {
                setFetched(0)
                setStep(2)
              }}
            />
          )}

          {step === 2 && <FetchStep fetched={fetched} />}

          {step === 3 && <DoneStep service={service} onClose={onClose} />}
        </div>
      </div>
    </div>
  )
}
