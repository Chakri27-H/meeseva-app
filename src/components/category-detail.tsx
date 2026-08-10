import { Building2, Clock, ArrowLeft, ArrowUpRight } from 'lucide-react'
import { bandCount, isLive, type Category } from '@/lib/catalogue'
import { CATEGORY_ICON, BANDS, CHIP_CLASS } from '@/lib/category-meta'
import { useLang, catName, catTag, tDept, tService } from '@/lib/i18n'
import { Reveal } from './reveal'

export function CategoryDetail({
  category,
  onGoHome,
  onOpenConsent,
}: {
  category: Category
  onGoHome: () => void
  onOpenConsent: (svc: string) => void
}) {
  const { t, lang } = useLang()
  const Icon = CATEGORY_ICON[category.id]

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8">
      {/* back + breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-navy shadow-[0_2px_10px_rgba(1,97,59,0.05)] transition-all hover:-translate-x-0.5 hover:border-brand hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" /> {t('cat.backHome')}
        </button>
        <span className="text-[13px] text-muted-foreground">
          <button type="button" onClick={onGoHome} className="cursor-pointer font-medium text-orange hover:underline">
            {t('nav.home')}
          </button>{' '}
          ›{' '}
          <button type="button" onClick={onGoHome} className="cursor-pointer font-medium text-orange hover:underline">
            {t('nav.lifeServices')}
          </button>{' '}
          › <span className="text-ink">{category.id}. {catName(lang, category.id, category.name)}</span>
        </span>
      </div>

      {/* detail hero */}
      <div className="flex flex-col items-start gap-5 rounded-2xl bg-gradient-to-r from-brand-deep to-brand p-7 text-white shadow-[0_16px_50px_rgba(1,97,59,0.16)] sm:flex-row sm:items-center sm:p-8">
        <span className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
          <Icon className="h-9 w-9" strokeWidth={1.5} />
        </span>
        <div className="min-w-0">
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/55">
            {t('cat.eyebrow')} · {category.id}
          </span>
          <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-[28px]">
            {catName(lang, category.id, category.name)}
          </h2>
          <p className="mt-1.5 max-w-2xl text-white/75">{catTag(lang, category.id, category.tag)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/14 px-3 py-1 text-[11.5px] font-semibold text-white">
              {t('cat.servicesCount', { n: category.items.length })}
            </span>
            <span className="rounded-full bg-status-available-soft px-3 py-1 text-[11.5px] font-semibold text-status-available">
              {t('cat.live', { n: bandCount(category, 'available') })}
            </span>
            <span className="rounded-full bg-status-new-soft px-3 py-1 text-[11.5px] font-semibold text-status-new">
              {t('cat.proposed', { n: bandCount(category, 'soon') })}
            </span>
          </div>
        </div>
      </div>

      {/* status bands */}
      {BANDS.map((meta) => {
        const rows = category.items.filter((i) => i.band === meta.band)
        if (rows.length === 0) return null
        return (
          <section key={meta.band} className="mt-12">
            {/* band header */}
            <div className="flex items-center gap-3 border-b border-border pb-3">
              <span className={`h-8 w-1.5 shrink-0 rounded-full ${meta.dotClass}`} />
              <div className="flex-1">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-lg font-bold text-navy sm:text-xl">{t(`band.${meta.band}.title`)}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${CHIP_CLASS[meta.band]}`}
                  >
                    {rows.length}
                  </span>
                </div>
                <p className="mt-0.5 text-[13.5px] text-muted-foreground">{t(`band.${meta.band}.sub`)}</p>
              </div>
            </div>

            {/* service cards */}
            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {rows.map((it, idx) => (
                <Reveal key={`${it.sl}-${idx}`} delay={Math.min(idx, 6) * 0.03} y={12} className="h-full">
                  {/* only live services can be applied for */}
                  <button
                    type="button"
                    disabled={!isLive(it)}
                    onClick={() => onOpenConsent(it.event)}
                    title={isLive(it) ? undefined : t('band.soon.title')}
                    className="group flex h-full w-full flex-col rounded-2xl border border-border bg-card p-5 text-left transition-all enabled:cursor-pointer enabled:hover:-translate-y-0.5 enabled:hover:border-brand enabled:hover:shadow-[0_12px_30px_rgba(1,97,59,0.10)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {/* top row: number + status */}
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-[12.5px] font-bold text-brand">
                        {it.sl}
                      </span>
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-[11.5px] font-semibold ${CHIP_CLASS[it.band]}`}
                      >
                        {t(`chip.${it.band}`)}
                      </span>
                    </div>

                    {/* title */}
                    <h4 className="flex items-start gap-1.5 text-[16px] font-bold leading-snug text-navy">
                      <span className="flex-1">{tService(lang, it.sl, 'event', it.event)}</span>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-border transition-colors group-hover:text-brand" />
                    </h4>

                    {/* service description */}
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                      {tService(lang, it.sl, 'service', it.service)}
                    </p>

                    {/* meta footer */}
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/70 pt-3.5 text-[12.5px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 shrink-0 text-brand/70" />
                        <span className="font-medium text-ink">{tDept(lang, it.dept)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-orange/70" />
                        {tService(lang, it.sl, 'trigger', it.trigger)}
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </section>
        )
      })}

      <div className="mt-14 text-center">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-deep"
        >
          <ArrowLeft className="h-4 w-4" /> {t('cat.back')}
        </button>
      </div>
    </div>
  )
}
