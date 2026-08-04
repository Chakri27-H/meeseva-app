import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Clock, Search, ChevronDown, Menu, X, CircleUserRound } from 'lucide-react'
import { MeeSevaLogo } from './meeseva-logo'
import { useLang } from '@/lib/i18n'
import { useSession } from '@/lib/session'
import { cn } from '@/lib/utils'

/** `to` marks a router route; everything else is an in-page anchor. */
const NAV: { key: string; href: string; to?: string; caret?: boolean }[] = [
  { key: 'nav.home', href: '/', to: '/' },
  { key: 'nav.lifeServices', href: '#allcats', caret: true },
  { key: 'nav.centres', href: '/centres', to: '/centres' },
  { key: 'nav.contact', href: '#footer' },
]

const LEADERS = [
  { img: '/images/Revanth reddy.jpg', roleKey: 'leader.cm.role', nameKey: 'leader.cm.name' },
  { img: '/images/Sridhar babu.webp', roleKey: 'leader.it.role', nameKey: 'leader.it.name' },
]

export function SiteHeader({
  onSearchFocus,
  onOpenConsent,
  onGoHome,
  overlay = false,
}: {
  onSearchFocus?: () => void
  onOpenConsent?: () => void
  /**
   * Landing page only. The home links route to "/", but the landing page also
   * holds the open-category state, which a same-path navigation would not
   * clear, so it hands this in to reset itself.
   */
  onGoHome?: () => void
  /** Float transparently over the hero (reference-style); turns dark glass on scroll. */
  overlay?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useLang()
  const { user } = useSession()

  function goHome() {
    onGoHome?.()
    window.scrollTo({ top: 0 })
  }

  useEffect(() => {
    if (!overlay) return
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [overlay])

  return (
    <div className={cn(overlay && 'fixed inset-x-0 top-[var(--a11y-bar-h)] z-40')}>
      {/* utility bar */}
      <div
        className={cn(
          'text-[12.5px] text-white/70',
          overlay ? (scrolled ? 'bg-brand-deep' : 'border-b border-white/10 bg-black/20 backdrop-blur-sm') : 'bg-brand-deep',
        )}
      >
        <div className="mx-auto flex h-[56px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-4 sm:gap-7">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <Phone className="h-3.5 w-3.5 text-orange" strokeWidth={2} />
              <span className="hidden sm:inline">{t('util.callOn')}</span> 1800 123 4567
            </span>
            <span className="hidden items-center gap-2 whitespace-nowrap md:flex">
              <Clock className="h-3.5 w-3.5 text-orange" strokeWidth={2} />
              {t('util.hours')}
            </span>
          </div>
          {/* placeholder links (small screens) */}
          <div className="flex items-center gap-5 lg:hidden">
            <a href="#" className="transition-colors hover:text-white">
              {t('util.council')}
            </a>
            <a href="#" className="hidden transition-colors hover:text-white sm:inline">
              {t('util.vacancies')}
            </a>
            <a href="#footer" className="transition-colors hover:text-white">
              {t('util.grievances')}
            </a>
          </div>

          {/* state leadership (large screens) */}
          <div className="hidden items-center gap-6 lg:flex">
            {LEADERS.map((l) => (
              <span key={l.img} className="flex items-center gap-2.5 whitespace-nowrap">
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-white/30">
                  <img src={l.img} alt={t(l.nameKey)} className="absolute inset-0 h-full w-full object-cover object-top" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10px] uppercase tracking-[0.12em] text-white/45">{t(l.roleKey)}</span>
                  <span className="block text-[12.5px] font-semibold text-white">{t(l.nameKey)}</span>
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* main header */}
      <header
        className={cn(
          'transition-colors duration-300',
          overlay
            ? scrolled
              ? 'border-b border-white/10 bg-brand-deep/90 backdrop-blur-md'
              : 'bg-transparent'
            : 'sticky top-[var(--a11y-bar-h)] z-30 border-b border-border bg-background/90 backdrop-blur-md backdrop-saturate-150',
        )}
      >
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center gap-4 px-5 sm:px-8 xl:gap-6">
          <Link to="/" onClick={goHome} aria-label="MeeSeva home" className="shrink-0">
            <MeeSevaLogo onLight={!overlay} />
          </Link>

          <nav className="hidden min-w-0 items-center gap-5 xl:flex">
            {NAV.map((item, i) => {
              const linkClass = cn(
                'group relative flex items-center gap-1.5 whitespace-nowrap py-2 text-[15px] font-medium transition-colors',
                overlay
                  ? i === 0
                    ? 'text-white'
                    : 'text-white/75 hover:text-white'
                  : i === 0
                    ? 'text-brand'
                    : 'text-ink hover:text-brand',
              )
              const inner = (
                <>
                  {t(item.key)}
                  {item.caret && <ChevronDown className="h-3.5 w-3.5 opacity-55" />}
                  <span
                    className={cn(
                      'absolute bottom-0 left-0 h-0.5 transition-all duration-300',
                      overlay ? 'bg-orange' : 'bg-brand',
                      i === 0 ? 'right-0' : 'right-full group-hover:right-0',
                    )}
                  />
                </>
              )
              return item.to ? (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={item.to === '/' ? goHome : undefined}
                  className={linkClass}
                >
                  {inner}
                </Link>
              ) : (
                <a key={item.key} href={item.href} className={linkClass}>
                  {inner}
                </a>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={onSearchFocus}
              aria-label="Search services"
              className={cn(
                'grid place-items-center transition-colors',
                overlay ? 'text-white/85 hover:text-white' : 'text-navy hover:text-brand',
              )}
            >
              <Search className="h-5 w-5" strokeWidth={2} />
            </button>

            {/* language now lives in the persistent accessibility bar */}

            {user ? (
              <Link
                to="/profile"
                className="hidden items-center gap-2 whitespace-nowrap rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground transition-all hover:bg-[#d85f22] hover:shadow-[0_10px_24px_rgba(234,106,42,0.28)] md:inline-flex"
              >
                <CircleUserRound className="h-4.5 w-4.5" strokeWidth={2} /> {t('cta.myProfile')}
              </Link>
            ) : (
              <button
                type="button"
                onClick={onOpenConsent}
                className="hidden items-center gap-2 whitespace-nowrap rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground transition-all hover:bg-[#d85f22] hover:shadow-[0_10px_24px_rgba(234,106,42,0.28)] md:inline-flex"
              >
                <CircleUserRound className="h-4.5 w-4.5" strokeWidth={2} /> {t('cta.login')}
              </button>
            )}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className={cn('grid place-items-center xl:hidden', overlay ? 'text-white' : 'text-navy')}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* mobile menu */}
        {open && (
          <div className="border-t border-border bg-background xl:hidden">
            <nav className="mx-auto flex max-w-[1440px] flex-col px-5 py-3 sm:px-8">
              {NAV.map((item) =>
                item.to ? (
                  <Link
                    key={item.key}
                    to={item.to}
                    onClick={() => {
                      setOpen(false)
                      if (item.to === '/') goHome()
                    }}
                    className="border-b border-border py-3 text-[15px] font-medium text-ink last:border-0 hover:text-brand"
                  >
                    {t(item.key)}
                  </Link>
                ) : (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-3 text-[15px] font-medium text-ink last:border-0 hover:text-brand"
                  >
                    {t(item.key)}
                  </a>
                ),
              )}
              {user ? (
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground"
                >
                  <CircleUserRound className="h-4.5 w-4.5" strokeWidth={2} /> {t('cta.myProfile')}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    onOpenConsent?.()
                  }}
                  className="mt-3 flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground"
                >
                  <CircleUserRound className="h-4.5 w-4.5" strokeWidth={2} /> {t('cta.login')}
                </button>
              )}
            </nav>
          </div>
        )}
      </header>
    </div>
  )
}
