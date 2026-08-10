import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { CENTRES, sumCentres } from '@/lib/centres'
import { useLang } from '@/lib/i18n'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { Reveal } from '@/components/reveal'
import { CentresStats } from '@/components/centres-stats'
import { CentresTable, type SortKey } from '@/components/centres-table'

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
          <CentresStats />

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
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-brand cursor-pointer"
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

          <CentresTable rows={rows} sort={sort} toggleSort={toggleSort} totals={totals} filtering={filtering} />

          <Reveal delay={0.14}>
            <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">{t('centres.source')}</p>
          </Reveal>
        </div>
      </main>

      <SiteFooter onGoHome={() => navigate('/')} />
    </div>
  )
}
