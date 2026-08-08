import { Building2, MapPin, Store } from 'lucide-react'
import { CENTRES, CENTRE_TOTALS } from '@/lib/centres'
import { useLang } from '@/lib/i18n'
import { Reveal } from './reveal'

export function CentresStats() {
  const { t } = useLang()

  const stats: { label: string; value: string; icon: typeof MapPin }[] = [
    { label: t('centres.stat.total'), value: CENTRE_TOTALS.total.toLocaleString('en-IN'), icon: Store },
    { label: t('centres.stat.districts'), value: String(CENTRES.length), icon: MapPin },
    { label: 'TSTS', value: CENTRE_TOTALS.tsts.toLocaleString('en-IN'), icon: Building2 },
    { label: 'TSONLINE', value: CENTRE_TOTALS.tsonline.toLocaleString('en-IN'), icon: Building2 },
    { label: 'OSS', value: CENTRE_TOTALS.oss.toLocaleString('en-IN'), icon: Building2 },
    { label: 'GOVT', value: CENTRE_TOTALS.govt.toLocaleString('en-IN'), icon: Building2 },
  ]

  return (
    <Reveal>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="rounded-xl border border-border bg-card p-5">
              <Icon className="h-5 w-5 text-orange" strokeWidth={2} />
              <div className="mt-3 text-2xl font-extrabold tracking-tight text-navy">{s.value}</div>
              <div className="mt-0.5 text-[12.5px] font-medium text-muted-foreground">{s.label}</div>
            </div>
          )
        })}
      </div>
    </Reveal>
  )
}
