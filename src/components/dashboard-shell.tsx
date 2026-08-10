import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  UserRound,
  LayoutGrid,
  Menu,
  X,
  ChevronRight,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react'
import { MeeSevaLogo } from './meeseva-logo'
import { useLang } from '@/lib/i18n'
import { useFocusTrap } from '@/lib/use-focus-trap'
import { cn } from '@/lib/utils'

/**
 * Dashboard chrome: a side nav carrying the brand mark and the two things the
 * console needs, the citizen's profile and the service list. No separate top
 * bar — the brand mark lives in the sidebar itself, on both mobile and desktop.
 */

export type ServiceItem = {
  key: string
  label: string
  icon: LucideIcon
  /** where it hands off on the existing MeeSeva portal; absent means nothing
      in this group is live yet, so the entry renders disabled */
  href?: string
  /** count of live services behind this entry */
  liveCount: number
}

/**
 * The service menu. Entries with something live hand off to the existing
 * MeeSeva portal, which is where those services actually run; the rest are
 * disabled and marked coming soon.
 */
function  ServiceGroup({ services, onNavigate }: { services: ServiceItem[]; onNavigate?: () => void }) {
  const { t } = useLang()
  const [open, setOpen] = useState(true)

  return (
    <div className="border-t border-white/10 py-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3 text-left text-white/80 transition-colors cursor-pointer hover:bg-white/10 hover:text-white"
      >
        <LayoutGrid className="h-4.5 w-4.5 shrink-0" strokeWidth={1.9} />
        <span className="flex-1 text-[14px] font-medium">{t('dash.nav.allServices')}</span>
        <ChevronRight className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-90')} />
      </button>

      {open && (
        <ul className="pb-1">
          {services.map((s) => {
            const Icon = s.icon
            const row = 'flex w-full items-center gap-2.5 py-2 pl-2 pr-4 text-left text-[13px]'

            if (!s.href) {
              return (
                <li key={s.key}>
                  <span
                    aria-disabled="true"
                    title={t('band.soon.title')}
                    className={cn(row, 'cursor-not-allowed text-white/30')}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                    <span className="flex-1">{s.label}</span>
                  </span>
                </li>
              )
            }

            return (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={onNavigate}
                  title={t('dash.opensPortal')}
                  className={cn(row, 'group text-white/85 transition-colors hover:bg-white/10 hover:text-white')}
                >
                  <Icon className="h-4 w-4 shrink-0 text-orange" strokeWidth={1.8} />
                  <span className="flex-1">{s.label}</span>
                  <span className="shrink-0 rounded-full bg-status-available-soft px-1.5 py-0.5 text-[10px] font-bold text-status-available">
                    {s.liveCount}
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-70" />
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export function DashboardShell({
  children,
  services,
  onShowProfile,
}: {
  children: ReactNode
  services: ServiceItem[]
  onShowProfile: () => void
}) {
  const { t } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  const asideRef = useRef<HTMLElement>(null)

  // the mobile drawer needs to know it's on desktop so it doesn't mark itself
  // inert there — the "lg:" classes make it always-visible at that breakpoint,
  // regardless of menuOpen, and inert must agree with what's actually on screen
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setIsDesktop(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // only a real overlay/dialog on mobile while open — on desktop this same
  // <aside> is a plain static sidebar, not something to trap focus in or lock
  // scroll for
  const drawerActive = !isDesktop && menuOpen

  useFocusTrap(asideRef, drawerActive)

  useEffect(() => {
    if (!drawerActive) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerActive])

  useEffect(() => {
    if (!drawerActive) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [drawerActive])

  return (
    <div className="flex h-[calc(100vh-var(--a11y-bar-h))] flex-col overflow-hidden bg-muted/40">
      {/* mobile side-nav trigger: always visible, opens the drawer below it */}
      <div className="z-30 flex h-[var(--mobile-nav-h)] shrink-0 items-center border-b border-border bg-card px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-[13px] font-semibold text-navy cursor-pointer"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />} {t('dash.menu')}
        </button>
      </div>

      {/* backdrop: tap outside the mobile drawer to close it; fades with the slide */}
      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        className={cn(
          'fixed inset-0 top-[calc(var(--a11y-bar-h)+var(--mobile-nav-h))] z-30 cursor-pointer bg-black/40 transition-opacity duration-300 ease-out lg:hidden',
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <div className="flex min-h-0 flex-1">
        {/* side nav: a bounded-height overlay on mobile so opening it scrolls
            within itself instead of pushing the page content down; a fixed,
            never-scrolls column on desktop — only the service list inside it
            (and <main>, separately) ever scroll. Carries the brand mark
            itself — there's no separate top bar. */}
        <aside
          ref={asideRef}
          inert={!isDesktop && !menuOpen}
          role={drawerActive ? 'dialog' : undefined}
          aria-modal={drawerActive || undefined}
          aria-label={drawerActive ? t('dash.sidebarLabel') : undefined}
          className={cn(
            'flex w-full shrink-0 flex-col bg-navy transition-transform duration-300 ease-out',
            'fixed inset-x-0 top-[calc(var(--a11y-bar-h)+var(--mobile-nav-h))] z-40 max-h-[calc(100vh-var(--a11y-bar-h)-var(--mobile-nav-h))]',
            menuOpen ? 'translate-x-0' : '-translate-x-full',
            'lg:static lg:h-auto lg:max-h-none lg:w-[260px] lg:translate-x-0',
          )}
        >
          <nav aria-label={t('dash.sidebarLabel')} className="flex min-h-0 flex-1 flex-col">
            {/* pinned header: brand mark + profile stay put while the service list scrolls
                (it's a plain flex sibling outside the scroll container below, not sticky) */}
            <div className="shrink-0 py-2">
              <Link to="/" aria-label="MeeSeva home" className="flex items-center px-4 py-4">
                <MeeSevaLogo onLight={false} className="scale-90" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  onShowProfile()
                  setMenuOpen(false)
                }}
                className="flex w-full items-center gap-3 border-t border-white/10 bg-white/12 px-4 py-3 text-left text-white transition-colors cursor-pointer hover:bg-white/15"
              >
                <UserRound className="h-4.5 w-4.5 shrink-0" strokeWidth={1.9} />
                <span className="flex-1 text-[14px] font-medium">{t('dash.nav.profile')}</span>
              </button>
            </div>

            {/* only this part scrolls once the service list outgrows the available height */}
            <div
              className={cn(
                'min-h-0 flex-1 overflow-y-auto pb-2',
                // custom scrollbar: thin, translucent, matches the dark sidebar instead of the browser default
                '[scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent]',
                '[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent',
                '[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/25 [&::-webkit-scrollbar-thumb:hover]:bg-white/40',
              )}
            >
              <ServiceGroup services={services} onNavigate={() => setMenuOpen(false)} />
            </div>
          </nav>
        </aside>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
