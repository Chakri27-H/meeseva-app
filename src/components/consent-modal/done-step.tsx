import { Link } from 'react-router-dom'
import { ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { useSession } from '@/lib/session'

export function DoneStep({ service, onClose }: { service: string; onClose: () => void }) {
  const { t } = useLang()
  const { user } = useSession()

  // DoneStep only ever renders as step 3, reached right after a successful
  // login, so `user` is always set here — this guard is just for TypeScript.
  if (!user) return null

  const genderLabel = t(`profile.gender.${user.gender}`)
  const subtitle = user.district ? `${user.aadhaarMasked} · ${user.district}` : user.aadhaarMasked

  return (
    <div>
      <h3 className="mb-1 flex items-center gap-2 text-xl font-bold text-navy">
        <ShieldCheck className="h-6 w-6 text-status-available" /> {t('consent.done.h')}
      </h3>
      <p className="mb-4 text-sm text-muted-foreground">{t('consent.done.p')}</p>

      <div className="overflow-hidden rounded-xl border border-border">
        <div className="flex items-center gap-4 bg-navy px-4 py-4 text-white">
          {user.photoDataUri ? (
            <img
              src={user.photoDataUri}
              alt=""
              className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
            />
          ) : (
            <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-orange text-[21px] font-bold text-orange-foreground">
              {user.initials}
            </span>
          )}
          <span>
            <b className="text-base text-white">{user.name}</b>
            <small className="block text-white/70">{subtitle}</small>
          </span>
        </div>
        {(
          [
            [t('consent.done.dob'), new Date(user.dob).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })],
            [t('profile.f.gender'), genderLabel],
            [t('profile.f.address'), user.address],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-t border-border px-4 py-3 text-[13.5px]">
            <span className="shrink-0 text-muted-foreground">{k}</span>
            <b className="text-right font-medium text-ink">
              {v} <span className="text-[11px] font-semibold text-status-available">{t('consent.tag.verified')}</span>
            </b>
          </div>
        ))}
      </div>

      {service && (
        <div className="mt-3.5 rounded-xl border border-[#bfe3cf] bg-status-available-soft p-4">
          <h5 className="mb-2.5 flex items-center gap-1.5 text-sm font-bold text-status-available">
            <Sparkles className="h-4 w-4" /> {t('consent.autofill', { s: service })}
          </h5>
          {(
            [
              [t('consent.af.name'), user.name],
              [t('consent.af.addr'), user.address],
              [t('consent.af.docs'), t('consent.af.docsV')],
              [t('consent.af.need'), t('consent.af.needV')],
            ] as const
          ).map(([k, v]) => (
            <div
              key={k}
              className="flex justify-between gap-4 border-b border-dashed border-[#cfe6d8] py-1.5 text-[13px] last:border-0"
            >
              <span className="shrink-0 text-muted-foreground">{k}</span>
              <b className="text-right font-semibold text-ink">{v}</b>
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
          className="mt-2.5 w-full cursor-pointer rounded-lg border-[1.5px] border-border py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
        >
          {t('consent.done.continue')}
        </button>
      )}
    </div>
  )
}
