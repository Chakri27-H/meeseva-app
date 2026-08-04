import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  X,
  ShieldCheck,
  FileText,
  Check,
  Sparkles,
  UserRound,
  Eye,
  EyeOff,
  CircleAlert,
  IdCard,
  KeyRound,
} from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { LOGIN_AGE, useSession, type LoginMethod } from '@/lib/session'

const CONSENT_ITEMS = [
  { tKey: 'consent.item1.t', sKey: 'consent.item1.s', on: true },
  { tKey: 'consent.item2.t', sKey: 'consent.item2.s', on: true },
  { tKey: 'consent.item3.t', sKey: 'consent.item3.s', on: true },
  { tKey: 'consent.item4.t', sKey: 'consent.item4.s', on: false },
  { tKey: 'consent.item5.t', sKey: 'consent.item5.s', on: false },
]

const FETCH_KEYS = [
  'consent.fetch.l1',
  'consent.fetch.l2',
  'consent.fetch.l3',
  'consent.fetch.l4',
  'consent.fetch.l5',
]

function StepDots({ step }: { step: number }) {
  return (
    <div className="mb-6 flex gap-1.5">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 rounded ${i <= step ? 'bg-orange' : 'bg-border'} transition-colors duration-300`}
        />
      ))}
    </div>
  )
}

export function ConsentModal({
  open,
  service,
  onClose,
}: {
  open: boolean
  service: string
  onClose: () => void
}) {
  const { t } = useLang()
  const [step, setStep] = useState(0)
  const [checks, setChecks] = useState(CONSENT_ITEMS.map((c) => c.on))
  const [fetched, setFetched] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)

  /* --- login step --------------------------------------------------------
     Citizens authenticate with Aadhaar + OTP (which is what lets MeeSeva pull
     their records), or with the username + password every citizen aged 5 and
     above holds. --- */
  const { login } = useSession()
  const [method, setMethod] = useState<LoginMethod>('aadhaar')
  const [aadhaar, setAadhaar] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [loginError, setLoginError] = useState('')

  /** digits only, max 12, displayed in 4-4-4 groups */
  const aadhaarDigits = aadhaar.replace(/\D/g, '')

  // reset on open
  useEffect(() => {
    if (open) {
      setStep(0)
      setChecks(CONSENT_ITEMS.map((c) => c.on))
      setFetched(0)
      setMethod('aadhaar')
      setAadhaar('')
      setOtpSent(false)
      setOtp('')
      setUsername('')
      setPassword('')
      setShowPwd(false)
      setLoginError('')
    }
  }, [open])

  function chooseMethod(next: LoginMethod) {
    setMethod(next)
    setLoginError('')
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
    if (method === 'aadhaar') {
      if (aadhaarDigits.length !== 12) {
        setLoginError(t('login.aadhaar.err'))
        return
      }
      if (otp.replace(/\D/g, '').length !== 6) {
        setLoginError(t('login.otp.err'))
        return
      }
    } else if (!username.trim() || !password) {
      setLoginError(t('consent.login.err'))
      return
    }

    setLoginError('')
    login(method)
    setStep(1)
  }

  // fetch animation on step 2
  useEffect(() => {
    if (step !== 2) return
    setFetched(0)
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
          <button type="button" onClick={onClose} aria-label={t('consent.close')} className="text-2xl leading-none opacity-85 transition-all hover:rotate-90 hover:opacity-100">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-7">
          <StepDots step={step} />

          {step === 0 && (
            <div>
              <h3 className="mb-1 text-xl font-bold text-navy">{t('consent.login.h')}</h3>
              <p className="mb-4 text-sm text-muted-foreground">{t('consent.login.p')}</p>

              {/* Aadhaar OTP is the path that unlocks the record pull */}
              <div className="mb-4 flex rounded-lg border-[1.5px] border-border p-1">
                    {(
                      [
                        { id: 'aadhaar', label: t('login.method.aadhaar'), icon: IdCard },
                        { id: 'password', label: t('login.method.password'), icon: KeyRound },
                      ] as const
                    ).map((m) => {
                      const Icon = m.icon
                      const active = method === m.id
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => chooseMethod(m.id)}
                          aria-pressed={active}
                          className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-2.5 text-[12.5px] font-semibold transition-colors ${
                            active ? 'bg-brand text-brand-foreground' : 'text-muted-foreground hover:bg-muted'
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                          {m.label}
                        </button>
                      )
                    })}
                  </div>

                  {method === 'aadhaar' ? (
                    <>
                      <TextField
                        label={t('login.aadhaar.label')}
                        value={aadhaar}
                        onChange={(v) => setAadhaar(formatAadhaar(v))}
                        placeholder={t('login.aadhaar.ph')}
                        inputMode="numeric"
                        autoComplete="off"
                        disabled={otpSent}
                        invalid={Boolean(loginError) && aadhaarDigits.length !== 12}
                        onEnter={otpSent ? submitLogin : sendOtp}
                      />

                      {otpSent && (
                        <>
                          <div className="-mt-1 mb-3.5 flex gap-2.5 rounded-lg border border-status-available/25 bg-status-available-soft px-4 py-3 text-[12.5px] leading-relaxed text-status-available">
                            <Check className="mt-px h-4 w-4 shrink-0" strokeWidth={3} />
                            <span>{t('login.otp.sent', { n: aadhaarDigits.slice(-4) })}</span>
                          </div>
                          <TextField
                            label={t('login.otp.label')}
                            value={otp}
                            onChange={(v) => setOtp(v.replace(/\D/g, '').slice(0, 6))}
                            placeholder={t('login.otp.ph')}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            invalid={Boolean(loginError) && otp.replace(/\D/g, '').length !== 6}
                            onEnter={submitLogin}
                          />
                          <div className="-mt-1 mb-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-medium">
                            <button
                              type="button"
                              onClick={() => {
                                setOtpSent(false)
                                setOtp('')
                                setLoginError('')
                              }}
                              className="text-brand underline-offset-4 hover:underline"
                            >
                              {t('login.otp.change')}
                            </button>
                            <button type="button" className="text-brand underline-offset-4 hover:underline">
                              {t('login.otp.resend')}
                            </button>
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <TextField
                        label={t('consent.login.user')}
                        value={username}
                        onChange={setUsername}
                        placeholder={t('consent.login.userPh')}
                        autoComplete="username"
                        invalid={Boolean(loginError) && !username.trim()}
                      />
                      <TextField
                        label={t('consent.login.pwd')}
                        value={password}
                        onChange={setPassword}
                        placeholder={t('consent.login.pwdPh')}
                        type={showPwd ? 'text' : 'password'}
                        autoComplete="current-password"
                        invalid={Boolean(loginError) && !password}
                        onEnter={submitLogin}
                        adornment={
                          <button
                            type="button"
                            onClick={() => setShowPwd((v) => !v)}
                            aria-label={showPwd ? t('consent.login.hide') : t('consent.login.show')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-brand"
                          >
                            {showPwd ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                          </button>
                        }
                      />
                      <div className="-mt-1 mb-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-medium">
                        <button type="button" className="text-brand underline-offset-4 hover:underline">
                          {t('consent.login.forgot')}
                        </button>
                        <button type="button" className="text-brand underline-offset-4 hover:underline">
                          {t('consent.login.register')}
                        </button>
                      </div>
                    </>
                  )}

                  <LoginError message={loginError} />

                  <button
                    type="button"
                    onClick={method === 'aadhaar' && !otpSent ? sendOtp : submitLogin}
                    className="mt-1 w-full rounded-lg bg-orange py-3.5 text-[15px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
                  >
                    {method === 'aadhaar' && !otpSent ? t('login.aadhaar.send') : t('consent.login.btn')}
                  </button>

              {/* why Aadhaar, and the age rule behind the password option */}
              <div className="mt-4 flex gap-2.5 rounded-lg border border-brand/20 bg-brand-soft px-4 py-3 text-[12.5px] leading-relaxed text-brand">
                <ShieldCheck className="mt-px h-4 w-4 shrink-0" />
                <span>{method === 'aadhaar' ? t('login.aadhaar.why') : t('login.ageRule', { n: LOGIN_AGE })}</span>
              </div>

            </div>
          )}

          {step === 1 && (
            <div>
              <h3 className="mb-1 text-xl font-bold text-navy">{t('consent.consent.h')}</h3>
              <p className="mb-3 text-sm text-muted-foreground">
                {t('consent.consent.p1')}{' '}
                <b className="text-ink">{service || t('consent.consent.thisService')}</b> {t('consent.consent.p2')}
              </p>
              <div className="my-4 rounded-xl border border-border p-1">
                {CONSENT_ITEMS.map((item, i) => (
                  <label
                    key={item.tKey}
                    className="flex cursor-pointer items-start gap-3.5 border-b border-border px-4 py-3.5 transition-colors last:border-0 hover:bg-muted"
                  >
                    <input
                      type="checkbox"
                      checked={checks[i]}
                      onChange={() => setChecks((prev) => prev.map((c, j) => (j === i ? !c : c)))}
                      className="mt-0.5 h-4.5 w-4.5 accent-[var(--brand)]"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-navy">{t(item.tKey)}</span>
                      <span className="block text-[12.5px] text-muted-foreground">{t(item.sKey)}</span>
                    </span>
                  </label>
                ))}
              </div>
              <Note icon={<FileText className="h-4 w-4 shrink-0" />}>{t('consent.consent.note')}</Note>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-4 w-full rounded-lg bg-orange py-3.5 text-[15px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
              >
                {t('consent.consent.btn')}
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="text-center">
                <div
                  className="mx-auto my-7 h-14 w-14 rounded-full border-[5px] border-brand-soft border-t-brand"
                  style={{ animation: 'meeseva-spin 1s linear infinite' }}
                />
                <h3 className="text-xl font-bold text-navy">{t('consent.fetch.h')}</h3>
                <p className="text-sm text-muted-foreground">{t('consent.fetch.p')}</p>
              </div>
              <div className="mt-3">
                {FETCH_KEYS.slice(0, fetched).map((key) => (
                  <div
                    key={key}
                    className="flex items-center gap-3 py-2.5 text-sm text-ink"
                    style={{ animation: 'meeseva-fade-up 0.4s forwards' }}
                  >
                    <Check className="h-4 w-4 font-bold text-status-available" strokeWidth={3} /> {t(key)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="mb-1 flex items-center gap-2 text-xl font-bold text-navy">
                <ShieldCheck className="h-6 w-6 text-status-available" /> {t('consent.done.h')}
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">{t('consent.done.p')}</p>

              <div className="overflow-hidden rounded-xl border border-border">
                <div className="flex items-center gap-4 bg-navy px-4 py-4 text-white">
                  <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-orange text-[21px] font-bold text-orange-foreground">
                    RK
                  </span>
                  <span>
                    <b className="text-base text-white">{t('consent.done.name')}</b>
                    <small className="block text-white/70">{t('consent.done.sub')}</small>
                  </span>
                </div>
                {[
                  [t('consent.done.dob'), t('consent.done.dobV'), t('consent.tag.verified')],
                  [t('consent.done.caste'), 'BC-D · 2019', t('consent.tag.onRecord')],
                  [t('consent.done.income'), '₹1,80,000 · 2025', t('consent.tag.onRecord')],
                  [t('consent.done.patta'), t('consent.done.pattaV'), t('consent.tag.linked')],
                ].map(([k, v, tag]) => (
                  <div key={k} className="flex justify-between border-t border-border px-4 py-3 text-[13.5px]">
                    <span className="text-muted-foreground">{k}</span>
                    <b className="font-medium text-ink">
                      {v} <span className="text-[11px] font-semibold text-status-available">{tag}</span>
                    </b>
                  </div>
                ))}
              </div>

              {service && (
                <div className="mt-3.5 rounded-xl border border-[#bfe3cf] bg-status-available-soft p-4">
                  <h5 className="mb-2.5 flex items-center gap-1.5 text-sm font-bold text-status-available">
                    <Sparkles className="h-4 w-4" /> {t('consent.autofill', { s: service })}
                  </h5>
                  {[
                    [t('consent.af.name'), t('consent.done.name')],
                    [t('consent.af.addr'), t('consent.af.addrV')],
                    [t('consent.af.docs'), t('consent.af.docsV')],
                    [t('consent.af.need'), t('consent.af.needV')],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex justify-between border-b border-dashed border-[#cfe6d8] py-1.5 text-[13px] last:border-0"
                    >
                      <span className="text-muted-foreground">{k}</span>
                      <b className="font-semibold text-ink">{v}</b>
                    </div>
                  ))}
                </div>
              )}

              <Link
                to="/profile"
                onClick={onClose}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-orange py-3.5 text-[15px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
              >
                <UserRound className="h-4.5 w-4.5" strokeWidth={2} /> {t('profile.dashboard')}
              </Link>

              {/* only offered when the flow began from a specific service */}
              {service && (
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2.5 w-full rounded-lg border-[1.5px] border-border py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  {t('consent.done.continue')}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/** Group a raw Aadhaar entry into 4-4-4, capped at 12 digits. */
function formatAadhaar(raw: string) {
  const digits = raw.replace(/\D/g, '').slice(0, 12)
  return digits.replace(/(.{4})/g, '$1 ').trim()
}

function LoginError({ message }: { message: string }) {
  if (!message) return null
  return (
    <p role="alert" className="-mt-1 mb-3 flex items-center gap-1.5 text-[12.5px] font-medium text-destructive">
      <CircleAlert className="h-4 w-4 shrink-0" /> {message}
    </p>
  )
}

/** Controlled text input with validation state and a trailing adornment slot. */
function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  autoComplete,
  inputMode,
  disabled = false,
  invalid = false,
  adornment,
  onEnter,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  autoComplete?: string
  inputMode?: 'numeric' | 'text' | 'tel'
  disabled?: boolean
  invalid?: boolean
  adornment?: React.ReactNode
  onEnter?: () => void
}) {
  return (
    <div className="mb-4">
      <label className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">{label}</label>
      <div className="relative">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && onEnter) onEnter()
          }}
          placeholder={placeholder}
          type={type}
          autoComplete={autoComplete}
          inputMode={inputMode}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          className={`w-full rounded-lg border-[1.5px] px-4 py-3.5 text-[15px] text-ink outline-none transition-all placeholder:text-muted-foreground/70 focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground ${
            invalid ? 'border-destructive' : 'border-border'
          } ${adornment ? 'pr-11' : ''}`}
        />
        {adornment}
      </div>
    </div>
  )
}

function Note({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <div className="mt-4 flex gap-2.5 rounded-lg border border-orange/25 bg-orange-soft px-4 py-3.5 text-[12.8px] leading-relaxed text-[#9a3c1c]">
      {icon}
      <span>{children}</span>
    </div>
  )
}
