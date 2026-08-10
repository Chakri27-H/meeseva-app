import { useMemo, forwardRef } from 'react'
import { Search, SearchX } from 'lucide-react'
import { CATALOGUE, STATS, bandCount, isLive, type Category, type Service } from '@/lib/catalogue'
import { CATEGORY_ICON, CHIP_CLASS } from '@/lib/category-meta'
import { useLang, catName, catTag, tDept, tService } from '@/lib/i18n'
import { Reveal } from './reveal'
import { SectionEyebrow } from './section-eyebrow'

type Hit = { c: Category; i: Service }

export const CatalogueSection = forwardRef<
  HTMLInputElement,
  {
    onOpenCategory: (id: string) => void
    onOpenConsent: (svc: string) => void
    query: string
    onQueryChange: (value: string) => void
  }
>(function CatalogueSection({ onOpenCategory, onOpenConsent, query, onQueryChange }, ref) {
  const { t, lang } = useLang()
  const q = query.trim().toLowerCase()

  const hits = useMemo<Hit[]>(() => {
    if (q.length < 2) return []
    const out: Hit[] = []
    for (const c of CATALOGUE) {
      for (const i of c.items) {
        if (`${i.event} ${i.service} ${i.dept}`.toLowerCase().includes(q)) out.push({ c, i })
      }
    }
    return out
  }, [q])

  const searching = q.length >= 2

  return (
    <section id="allcats" className="bg-muted">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-26">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionEyebrow>{t('cat.eyebrow')}</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-[37px]">{t('cat.title')}</h2>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="w-full max-w-md flex-1 sm:min-w-[300px]">
            <div className="flex overflow-hidden rounded-lg border border-border bg-card shadow-[0_4px_16px_rgba(1,97,59,0.06)]">
              <input
                ref={ref}
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={t('cat.searchPlaceholder', { n: STATS.total })}
                className="flex-1 bg-transparent px-4 py-3.5 text-[15px] text-ink outline-none placeholder:text-muted-foreground"
                aria-label="Search services"
              />
              <span className="grid place-items-center bg-brand px-5 text-primary-foreground">
                <Search className="h-4.5 w-4.5" />
              </span>
            </div>
          </Reveal>
        </div>

        {searching ? (
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-bold text-navy">
              {t(hits.length === 1 ? 'cat.resultFor' : 'cat.resultsFor', { n: hits.length, q: query })}
            </h3>
            {hits.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-brand">
                  <SearchX className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <h4 className="text-[17px] font-bold text-navy">{t('cat.noMatch.title')}</h4>
                <p className="max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">{t('cat.noMatch')}</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {hits.slice(0, 40).map(({ c, i }, idx) => {
                  const Icon = CATEGORY_ICON[c.id]
                  return (
                    <button
                      key={`${c.id}-${i.sl}-${idx}`}
                      type="button"
                      disabled={!isLive(i)}
                      onClick={() => onOpenConsent(i.event)}
                      title={isLive(i) ? undefined : t('band.soon.title')}
                      className="group flex items-start gap-4 rounded-xl border border-border bg-card px-5 py-4 text-left transition-all enabled:cursor-pointer enabled:hover:translate-x-0.5 enabled:hover:border-brand enabled:hover:shadow-[0_4px_16px_rgba(1,97,59,0.06)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[15.5px] font-semibold text-navy">
                          {tService(lang, i.sl, 'event', i.event)}
                        </span>
                        <span className="mt-1 block text-[13px] font-medium text-ink">
                          {tService(lang, i.sl, 'service', i.service)}
                        </span>
                        <span className="mt-0.5 block text-[13px] text-muted-foreground">
                          {c.id}. {catName(lang, c.id, c.name)} · {tDept(lang, i.dept)}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 self-center whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] font-semibold ${CHIP_CLASS[i.band]}`}
                      >
                        {t(`chip.${i.band}`)}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATALOGUE.map((c, i) => {
              const Icon = CATEGORY_ICON[c.id]
              return (
                <Reveal key={c.id} delay={Math.min(i, 8) * 0.05}>
                  <button
                    type="button"
                    onClick={() => onOpenCategory(c.id)}
                    className="group flex h-full w-full flex-col rounded-xl border border-border bg-card p-6 text-left transition-all cursor-pointer hover:-translate-y-1 hover:border-brand hover:shadow-[0_16px_50px_rgba(1,97,59,0.1)]"
                  >
                    <span className="mb-3 grid h-12 w-12 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-primary-foreground">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </span>
                    <h4 className="text-[17px] font-bold text-navy">
                      {c.id}. {catName(lang, c.id, c.name)}
                    </h4>
                    <p className="mt-1.5 min-h-10 text-[13.5px] leading-relaxed text-muted-foreground">
                      {catTag(lang, c.id, c.tag)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-[11.5px] font-semibold text-secondary-foreground">
                        {t('cat.servicesCount', { n: c.items.length })}
                      </span>
                      <span className="rounded-full bg-status-available-soft px-2.5 py-1 text-[11.5px] font-semibold text-status-available">
                        {t('cat.live', { n: bandCount(c, 'available') })}
                      </span>
                      <span className="rounded-full bg-status-new-soft px-2.5 py-1 text-[11.5px] font-semibold text-status-new">
                        {t('cat.proposed', { n: bandCount(c, 'soon') })}
                      </span>
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
})
