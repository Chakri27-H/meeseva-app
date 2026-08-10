import { FileText } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { CONSENT_ITEMS } from './data'
import { Note } from './note'

export function ConsentStep({
  service,
  checks,
  setChecks,
  onContinue,
}: {
  service: string
  checks: boolean[]
  setChecks: (update: (prev: boolean[]) => boolean[]) => void
  onContinue: () => void
}) {
  const { t } = useLang()
  return (
    <div>
      <h3 className="mb-1 text-xl font-bold text-navy">{t('consent.consent.h')}</h3>
      <p className="mb-3 text-sm text-muted-foreground">
        {t('consent.consent.p1')} <b className="text-ink">{service || t('consent.consent.thisService')}</b>{' '}
        {t('consent.consent.p2')}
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
        onClick={onContinue}
        className="mt-4 w-full cursor-pointer rounded-lg bg-orange py-3.5 text-[15px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
      >
        {t('consent.consent.btn')}
      </button>
    </div>
  )
}
