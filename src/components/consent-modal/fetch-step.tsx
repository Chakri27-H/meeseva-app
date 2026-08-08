import { Check } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { FETCH_KEYS } from './data'

export function FetchStep({ fetched }: { fetched: number }) {
  const { t } = useLang()
  return (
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
  )
}
