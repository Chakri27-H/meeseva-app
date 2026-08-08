import { Link } from 'react-router-dom'
import { ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { useLang } from '@/lib/i18n'

export function DoneStep({ service, onClose }: { service: string; onClose: () => void }) {
  const { t } = useLang()
  return (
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
  )
}
