import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { useSession } from '@/lib/session'
import { useToast } from '@/lib/toast'
import { AadhaarApiError, checkOtp, generateKey, generateOtp } from '@/lib/aadhaar-kyc/client'
import { parseKycResponse } from '@/lib/aadhaar-kyc/decodeKycXml'
import { mapKycToCitizen } from '@/lib/aadhaar-kyc/mapToCitizen'
import { getAadhaarDetails } from '@/lib/aadhaar-kyc/detailsClient'
import { CERT_TYPES, getCertStatus } from '@/lib/aadhaar-kyc/certStatusClient'
import { useFocusTrap } from '@/lib/use-focus-trap'
import { CONSENT_ITEMS, FETCH_KEYS } from './data'
import { StepDots } from './step-dots'
import { LoginStep } from './login-step'
import { ConsentStep } from './consent-step'
import { FetchStep } from './fetch-step'
import { DoneStep } from './done-step'

export function ConsentModal({ open, service, onClose }: { open: boolean; service: string; onClose: () => void }) {
  const { t } = useLang()
  const toast = useToast()
  const [step, setStep] = useState(0)
  const [checks, setChecks] = useState(CONSENT_ITEMS.map((c) => c.on))
  const [fetched, setFetched] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)

  /* --- login step --------------------------------------------------------
     Citizens authenticate with Aadhaar + OTP against the real MeeSeva Aadhaar
     OTP Authentication API, which is what lets MeeSeva pull their records. --- */
  const { login, setFamilyMembers, setCertHits } = useSession()
  const [aadhaar, setAadhaar] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [loginError, setLoginError] = useState('')
  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)
  // the key (step 1) and txn (step 2) the API hands back, needed for the final
  // checkotp call — not rendered, so refs rather than state
  const apiKeyRef = useRef('')
  const txnRef = useRef('')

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
      setSendingOtp(false)
      setVerifyingOtp(false)
    }
  }

  // refs (unlike state) can't be written during render, so their reset goes in an effect
  useEffect(() => {
    if (open) {
      apiKeyRef.current = ''
      txnRef.current = ''
    }
  }, [open])

  /** Distinguishes a transient failure (toast, worth retrying) from a terminal one (inline only). */
  function reportApiError(err: unknown, terminalMessageKey: 'login.aadhaar.sendFailed' | 'login.otp.verifyFailed') {
    if (err instanceof AadhaarApiError && err.retryable) {
      setLoginError(t('login.network.err'))
      toast.error(t('login.network.err'))
      return
    }
    setLoginError(t(terminalMessageKey))
  }

  async function sendOtp() {
    if (aadhaarDigits.length !== 12) {
      setLoginError(t('login.aadhaar.err'))
      return
    }
    setLoginError('')
    setSendingOtp(true)
    try {
      const key = await generateKey(aadhaarDigits)
      const otpResponse = await generateOtp(aadhaarDigits, key)
      apiKeyRef.current = key
      txnRef.current = otpResponse.txn
      setOtpSent(true)
    } catch (err) {
      reportApiError(err, 'login.aadhaar.sendFailed')
    } finally {
      setSendingOtp(false)
    }
  }

  /**
   * Fires right after OTP success, using the same Aadhaar number that just
   * verified — pulls Family + Certificates in the background while the
   * citizen clicks through Consent → Fetch → Done, so /profile already has
   * data by the time they get there. Never blocks the login flow: a failure
   * here is a soft failure (toast only), since checkOtp/login already
   * succeeded independently of this.
   */
  async function fetchLookupData(digits: string) {
    const [detailsOutcome, certsOutcome] = await Promise.allSettled([
      getAadhaarDetails(digits),
      Promise.all(
        CERT_TYPES.map(async (c) => {
          const res = await getCertStatus(c.key, digits)
          return res.Response.map((record) => ({ type: c.key, label: c.label, record }))
        }),
      ).then((groups) => groups.flat()),
    ])
    if (detailsOutcome.status === 'fulfilled') setFamilyMembers(detailsOutcome.value.familyMembers)
    if (certsOutcome.status === 'fulfilled') setCertHits(certsOutcome.value)
    if (detailsOutcome.status === 'rejected' && certsOutcome.status === 'rejected') {
      toast.error(t('login.lookupFailed'))
    }
  }

  async function submitLogin() {
    if (aadhaarDigits.length !== 12) {
      setLoginError(t('login.aadhaar.err'))
      return
    }
    if (otp.replace(/\D/g, '').length !== 6) {
      setLoginError(t('login.otp.err'))
      return
    }

    setLoginError('')
    setVerifyingOtp(true)
    try {
      const response = await checkOtp(aadhaarDigits, apiKeyRef.current, txnRef.current, otp)
      const xml = atob(response.responseXML)
      const citizen = mapKycToCitizen(parseKycResponse(xml), 'aadhaar')
      login(citizen)
      void fetchLookupData(aadhaarDigits)
      setStep(1)
    } catch (err) {
      reportApiError(err, 'login.otp.verifyFailed')
    } finally {
      setVerifyingOtp(false)
    }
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

  // freeze the page behind the modal so it can't be scrolled while open
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useFocusTrap(cardRef, open)

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[rgba(1,30,20,0.62)] p-5 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Pull My Data consent"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-[540px] cursor-auto overflow-hidden rounded-2xl bg-card shadow-[0_40px_90px_rgba(0,0,0,0.45)]"
        style={{ animation: 'meeseva-fade-up 0.32s cubic-bezier(0.22,1,0.36,1)' }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-navy px-7 py-5 text-white">
          <h3 className="text-[17px] font-semibold text-white">{t('consent.title')}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('consent.close')}
            className="cursor-pointer text-2xl leading-none opacity-85 transition-all hover:rotate-90 hover:opacity-100"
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
              sending={sendingOtp}
              verifying={verifyingOtp}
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
