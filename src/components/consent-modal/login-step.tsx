import { Check, ShieldCheck } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { formatAadhaar } from './data'
import { LoginError } from './login-error'
import { TextField } from './text-field'

export function LoginStep({
  aadhaar,
  setAadhaar,
  otpSent,
  otp,
  setOtp,
  loginError,
  sending,
  verifying,
  onChangeNumber,
  onSendOtp,
  onSubmit,
}: {
  aadhaar: string
  setAadhaar: (v: string) => void
  otpSent: boolean
  otp: string
  setOtp: (v: string) => void
  loginError: string
  /** awaiting keyGeneration + Generationotp */
  sending: boolean
  /** awaiting checkotp */
  verifying: boolean
  onChangeNumber: () => void
  onSendOtp: () => void
  onSubmit: () => void
}) {
  const { t } = useLang()
  const aadhaarDigits = aadhaar.replace(/\D/g, '')
  const busy = sending || verifying

  return (
    <div>
      <h3 className="mb-1 text-xl font-bold text-navy">{t('consent.login.h') } </h3>
      <p className="mb-4 text-sm text-muted-foreground">{t('consent.login.p')}</p>

      {/* Aadhaar + OTP is the only path: it is what unlocks the record pull */}
      <TextField
        label={t('login.aadhaar.label')}
        value={aadhaar}
        onChange={(v) => setAadhaar(formatAadhaar(v))}
        placeholder={t('login.aadhaar.ph')}
        inputMode="numeric"
        autoComplete="off"
        disabled={otpSent || busy}
        required
        autoFocus
        invalid={Boolean(loginError) && aadhaarDigits.length !== 12}
        onEnter={otpSent ? onSubmit : onSendOtp}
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
            disabled={verifying}
            required
            autoFocus
            invalid={Boolean(loginError) && otp.replace(/\D/g, '').length !== 6}
            onEnter={onSubmit}
          />
          <div className="-mt-1 mb-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-medium">
            <button
              type="button"
              onClick={onChangeNumber}
              disabled={busy}
              className="cursor-pointer text-brand underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t('login.otp.change')}
            </button>
            <button
              type="button"
              disabled={busy}
              className="cursor-pointer text-brand underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t('login.otp.resend')}
            </button>
          </div>
        </>
      )}

      <LoginError message={loginError} />

      <button
        type="button"
        onClick={otpSent ? onSubmit : onSendOtp}
        disabled={busy}
        className="mt-1 w-full cursor-pointer rounded-lg bg-orange py-3.5 text-[15px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? t('login.aadhaar.sending') : verifying ? t('login.otp.verifying') : otpSent ? t('consent.login.btn') : t('login.aadhaar.send')}
      </button>

      <div className="mt-4 flex gap-2.5 rounded-lg border border-brand/20 bg-brand-soft px-4 py-3 text-[12.5px] leading-relaxed text-brand">
        <ShieldCheck className="mt-px h-4 w-4 shrink-0" />
        <span>{t('login.aadhaar.why')}</span>
      </div>
    </div>
  )
}
