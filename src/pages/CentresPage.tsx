import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, Building2, ArrowUpDown, Store, X } from 'lucide-react'
import { CENTRES, CENTRE_COLUMNS, CENTRE_MAX, CENTRE_TOTALS, sumCentres, type CentreColumn } from '@/lib/centres'
import { useLang } from '@/lib/i18n'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type SortKey = 'sno' | 'district' | CentreColumn

export function CentresPage() {
  const { t } = useLang()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<{ key: SortKey; desc: boolean }>({ key: 'sno', desc: false })

  useEffect(() => {
    const prev = document.title
    document.title = 'MeeSeva Centres | Government of Telangana'
    return () => {
      document.title = prev
    }
  }, [])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = q ? CENTRES.filter((r) => r.district.toLowerCase().includes(q)) : CENTRES
    const sorted = [...filtered].sort((a, b) => {
      if (sort.key === 'district') return a.district.localeCompare(b.district)
      return a[sort.key] - b[sort.key]
    })
    return sort.desc ? sorted.reverse() : sorted
  }, [query, sort])

  // the footer reflects whatever is on screen, not the full state
  const totals = useMemo(() => sumCentres(rows), [rows])
  const filtering = rows.length !== CENTRES.length

  function toggleSort(key: SortKey) {
    setSort((s) =>
      s.key === key
        ? { key, desc: !s.desc }
        : // counts are most useful largest-first; names A→Z
          { key, desc: key !== 'district' && key !== 'sno' },
    )
  }

  const stats: { label: string; value: string; icon: typeof MapPin }[] = [
    { label: t('centres.stat.total'), value: CENTRE_TOTALS.total.toLocaleString('en-IN'), icon: Store },
    { label: t('centres.stat.districts'), value: String(CENTRES.length), icon: MapPin },
    { label: 'TSTS', value: CENTRE_TOTALS.tsts.toLocaleString('en-IN'), icon: Building2 },
    { label: 'TSONLINE', value: CENTRE_TOTALS.tsonline.toLocaleString('en-IN'), icon: Building2 },
    { label: 'OSS', value: CENTRE_TOTALS.oss.toLocaleString('en-IN'), icon: Building2 },
    { label: 'GOVT', value: CENTRE_TOTALS.govt.toLocaleString('en-IN'), icon: Building2 },
  ]

  return (
    <div id="top">
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        {/* header band */}
        <section className="bg-brand-deep text-white">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16">
            <Reveal>
              <SectionEyebrow className="text-orange">{t('centres.eyebrow')}</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="max-w-3xl text-pretty text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-[40px]">
                {t('centres.title')}
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75">{t('centres.subtitle')}</p>
            </Reveal>
          </div>
        </section>

        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16">
          {/* summary tiles */}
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

          {/* search */}
          <Reveal delay={0.06}>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <div className="relative w-full max-w-md">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground"
                  strokeWidth={2}
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('centres.searchPlaceholder')}
                  aria-label={t('centres.searchPlaceholder')}
                  className="w-full rounded-full border-[1.5px] border-border bg-card py-3 pl-11 pr-10 text-[15px] text-ink outline-none transition-all placeholder:text-muted-foreground/70 focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={t('centres.clear')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-brand"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                )}
              </div>
              <p className="text-[13px] text-muted-foreground" role="status">
                {filtering
                  ? t('centres.showing', { n: rows.length, total: CENTRES.length })
                  : t('centres.allDistricts', { n: CENTRES.length })}
              </p>
            </div>
          </Reveal>

          {/* table */}
          <Reveal delay={0.1}>
            <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <caption className="sr-only">{t('centres.title')}</caption>
                  <thead>
                    <tr className="border-b border-border bg-muted/60">
                      <th scope="col" className="w-14 px-4 py-3.5 text-[12px] font-bold uppercase tracking-wider text-muted-foreground">
                        {t('centres.col.sno')}
                      </th>
                      <SortableHeader
                        label={t('centres.col.district')}
                        active={sort.key === 'district'}
                        desc={sort.desc}
                        onClick={() => toggleSort('district')}
                        align="left"
                      />
                      {CENTRE_COLUMNS.map((c) => (
                        <SortableHeader
                          key={c.key}
                          label={c.label}
                          active={sort.key === c.key}
                          desc={sort.desc}
                          onClick={() => toggleSort(c.key)}
                          align="right"
                        />
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.district} className="border-b border-border transition-colors last:border-0 hover:bg-brand-soft/50">
                        <td className="px-4 py-3.5 text-[13px] tabular-nums text-muted-foreground">{r.sno}</td>
                        <td className="px-4 py-3.5 text-[14.5px] font-semibold text-navy">{r.district}</td>
                        <Cell value={r.govt} />
                        <Cell value={r.tsts} />
                        <Cell value={r.tsonline} />
                        <Cell value={r.oss} />
                        <td className="px-4 py-3.5 text-right">
                          <span className="text-[14.5px] font-bold tabular-nums text-ink">{r.total}</span>
                          {/* share of the largest district, for scale at a glance */}
                          <span aria-hidden="true" className="mt-1.5 block h-1 w-full overflow-hidden rounded-full bg-muted">
                            <span
                              className="block h-full rounded-full bg-orange"
                              style={{ width: `${Math.round((r.total / CENTRE_MAX) * 100)}%` }}
                            />
                          </span>
                        </td>
                      </tr>
                    ))}

                    {rows.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">
                          {t('centres.noMatch')}
                        </td>
                      </tr>
                    )}
                  </tbody>

                  {rows.length > 0 && (
                    <tfoot>
                      <tr className="border-t-2 border-border bg-muted/60">
                        <td className="px-4 py-4" />
                        <td className="px-4 py-4 text-[13px] font-bold uppercase tracking-wider text-navy">
                          {filtering ? t('centres.subtotal') : t('centres.total')}
                        </td>
                        <FootCell value={totals.govt} />
                        <FootCell value={totals.tsts} />
                        <FootCell value={totals.tsonline} />
                        <FootCell value={totals.oss} />
                        <FootCell value={totals.total} strong />
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">{t('centres.source')}</p>
          </Reveal>
        </div>
      </main>

      <SiteFooter onGoHome={() => navigate('/')} />
    </div>
  )
}

function SortableHeader({
  label,
  active,
  desc,
  onClick,
  align,
}: {
  label: string
  active: boolean
  desc: boolean
  onClick: () => void
  align: 'left' | 'right'
}) {
  return (
    <th
      scope="col"
      aria-sort={active ? (desc ? 'descending' : 'ascending') : 'none'}
      className={cn('px-4 py-3.5', align === 'right' && 'text-right')}
    >
      <button
        type="button"
        onClick={onClick}
        className={cn(
          'inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider transition-colors hover:text-brand',
          align === 'right' && 'flex-row-reverse',
          active ? 'text-brand' : 'text-muted-foreground',
        )}
      >
        {label}
        <ArrowUpDown className={cn('h-3.5 w-3.5', active ? 'opacity-100' : 'opacity-40')} />
      </button>
    </th>
  )
}

function Cell({ value }: { value: number }) {
  return (
    <td
      className={cn(
        'px-4 py-3.5 text-right text-[14px] tabular-nums',
        value === 0 ? 'text-muted-foreground/50' : 'text-ink',
      )}
    >
      {value}
    </td>
  )
}

function FootCell({ value, strong = false }: { value: number; strong?: boolean }) {
  return (
    <td
      className={cn(
        'px-4 py-4 text-right tabular-nums',
        strong ? 'text-[15px] font-extrabold text-brand' : 'text-[14px] font-bold text-navy',
      )}
    >
      {value.toLocaleString('en-IN')}
    </td>
  )
}
