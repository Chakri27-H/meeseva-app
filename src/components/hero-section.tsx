import { Search } from 'lucide-react'
import { CATALOGUE, STATS, bandCount } from '@/lib/catalogue'
import { CATEGORY_ICON, FEATURED } from '@/lib/category-meta'
import { useLang } from '@/lib/i18n'
import { CategoryGlyph } from './category-glyph'
import { Reveal } from './reveal'

export function HeroSection({
  onOpenCategory,
  search,
  onSearchChange,
  onSubmitSearch,
  onExploreAll,
}: {
  onOpenCategory: (id: string) => void
  search: string
  onSearchChange: (value: string) => void
  onSubmitSearch: () => void
  onExploreAll: () => void
}) {
  const { t } = useLang()

  const heroStats: Array<[string, string]> = [
    [`${STATS.total}+`, t('hero.stat.services')],
    [String(CATALOGUE.length), t('hero.stat.stages')],
    [`${STATS.avail}`, t('hero.stat.online')],
    ['24×7', t('hero.stat.access')],
    ['02', t('hero.stat.lang')],
  ]

  return (
    <>
      <section className="relative flex min-h-[700px] flex-col overflow-hidden bg-brand-deep text-white lg:min-h-[calc(100svh-var(--a11y-bar-h))]">
        {/* hero video */}
        <div className="absolute inset-0">
          <video
            className="absolute inset-0 h-full w-full object-cover object-center"
            src="/images/Charminar hero Video.mp4"
            poster="/images/hero-telangana.png"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Charminar monument in Hyderabad"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
        </div>

        {/* main content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-12 pt-44 sm:px-8 sm:pt-48">
          {/* ticker-style category chips */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-2.5">
              {FEATURED.slice(0, 3).map((id) => {
                const cat = CATALOGUE.find((c) => c.id === id)
                if (!cat) return null
                const Icon = CATEGORY_ICON[id]
                const live = bandCount(cat, 'available')
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onOpenCategory(id)}
                    className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-2 pr-3.5 text-[13px] font-medium text-white/85 backdrop-blur-md transition-colors hover:border-white/35 hover:bg-white/15"
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-white/70">
                      <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    {t(`short.${id}`)}
                    <span className="text-[12.5px] font-semibold text-emerald-300/90">
                      {live} {t('hero.chip.live')} ↗
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-8 max-w-4xl text-balance text-[44px] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[72px]">
              {t('hero.titleA')}
              <br />
              {t('hero.titleB')}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 text-lg font-semibold sm:text-[21px]">{t('hero.title')}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-white/75">{t('hero.subtitle')}</p>
          </Reveal>

          {/* glass search */}
          <Reveal delay={0.28}>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                onSubmitSearch()
              }}
              className="mt-9 flex max-w-xl items-center rounded-full border border-white/25 bg-white/10 p-1.5 backdrop-blur-md"
            >
              <input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t('hero.searchPlaceholder', { n: STATS.total })}
                aria-label="Search life services"
                className="min-w-0 flex-1 bg-transparent px-4 text-[15px] text-white outline-none placeholder:text-white/55"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
              >
                <Search className="h-4 w-4" />
                <span className="hidden sm:inline">{t('hero.searchBtn')}</span>
              </button>
            </form>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={0.34}>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreAll}
                className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.25)]"
              >
                {t('hero.exploreAll')}
              </button>
            </div>
          </Reveal>
        </div>

        {/* bottom stats row */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-10 sm:px-8">
          <Reveal>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
              {heroStats.map(([value, label]) => (
                <div key={label} className="border-t border-white/30 pt-4">
                  <dd className="text-[26px] font-bold leading-none tracking-tight sm:text-[28px]">{value}</dd>
                  <dt className="mt-1.5 text-[13px] text-white/65">{label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* quick categories */}
      <div className="mx-auto mt-12 max-w-[1440px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-card shadow-[0_30px_70px_rgba(1,97,59,0.16)] sm:grid-cols-3 lg:grid-cols-6">
            {FEATURED.map((id) => {
              const cat = CATALOGUE.find((c) => c.id === id)
              if (!cat) return null
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onOpenCategory(id)}
                  className="group border-b border-r border-border px-4 py-9 text-center transition-colors last:border-r-0 hover:bg-brand-soft"
                >
                  <span className="mb-4 grid h-12 place-items-center">
                    <CategoryGlyph
                      id={id}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                    />
                  </span>
                  <span className="block text-sm font-medium leading-snug text-navy">{t(`short.${id}`)}</span>
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>

      {/* orange band */}
      <div className="mt-16 bg-gradient-to-r from-orange to-[#d8521c] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-6 px-5 py-8 text-center sm:px-8">
          <Reveal>
            <p className="text-base font-medium leading-relaxed sm:text-[16.5px]">{t('hero.bandText')}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <button
              type="button"
              onClick={onExploreAll}
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-orange transition-transform hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,0,0,0.18)]"
            >
              {t('hero.exploreAll')}
            </button>
          </Reveal>
        </div>
      </div>
    </>
  )
}
