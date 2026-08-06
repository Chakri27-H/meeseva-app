import { useState, type ReactNode } from 'react'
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
import { cn } from '@/lib/utils'

/**
 * Dashboard chrome: a slim branded top bar and a side nav carrying just the
 * two things the console needs, the citizen's profile and the service list.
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

function TopBar() {
  return (
    <div className="sticky top-[var(--a11y-bar-h)] z-30 h-[var(--dash-bar-h)] border-b border-white/10 bg-navy">
      <div className="flex h-full items-center px-4 sm:px-6">
        <Link to="/" aria-label="MeeSeva home" className="shrink-0">
          <MeeSevaLogo onLight={false} className="scale-90" />
        </Link>
      </div>
    </div>
  )
}

/**
 * The service menu. Entries with something live hand off to the existing
 * MeeSeva portal, which is where those services actually run; the rest are
 * disabled and marked coming soon.
 */
function ServiceGroup({ services, onNavigate }: { services: ServiceItem[]; onNavigate?: () => void }) {
  const { t } = useLang()
  const [open, setOpen] = useState(true)

  return (
    <div className="border-t border-white/10 py-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-5 py-3 text-left text-white/80 transition-colors hover:bg-white/10 hover:text-white"
      >
        <LayoutGrid className="h-4.5 w-4.5 shrink-0" strokeWidth={1.9} />
        <span className="flex-1 text-[14px] font-medium">{t('dash.nav.allServices')}</span>
        <ChevronRight className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-90')} />
      </button>

      {open && (
        <ul className="pb-1">
          {services.map((s) => {
            const Icon = s.icon
            const row = 'flex w-full items-center gap-2.5 py-2 pl-11 pr-4 text-left text-[13px]'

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

  return (
    <div className="min-h-screen bg-muted/40">
      <TopBar />

      {/* mobile side-nav trigger */}
      <div className="sticky top-[calc(var(--a11y-bar-h)+var(--dash-bar-h))] z-20 border-b border-border bg-card px-4 py-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-[13px] font-semibold text-navy"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />} {t('dash.menu')}
        </button>
      </div>

      <div className="flex">
        {/* side nav: fixed column on desktop, disclosure on mobile */}
        {/* full-height panel: fills the viewport below both bars and stays put
            while the content scrolls */}
        <aside
          className={cn(
            'w-full shrink-0 bg-navy',
            'lg:sticky lg:top-[calc(var(--a11y-bar-h)+var(--dash-bar-h))] lg:block lg:h-[calc(100vh-var(--a11y-bar-h)-var(--dash-bar-h))] lg:w-[230px] lg:overflow-y-auto',
            menuOpen ? 'block' : 'hidden',
          )}
        >
          <nav aria-label={t('dash.sidebarLabel')} className="flex flex-col py-2">
            <button
              type="button"
              onClick={() => {
                onShowProfile()
                setMenuOpen(false)
              }}
              className="flex w-full items-center gap-3 bg-white/12 px-5 py-3 text-left text-white transition-colors hover:bg-white/15"
            >
              <UserRound className="h-4.5 w-4.5 shrink-0" strokeWidth={1.9} />
              <span className="flex-1 text-[14px] font-medium">{t('dash.nav.profile')}</span>
            </button>

            <ServiceGroup services={services} onNavigate={() => setMenuOpen(false)} />
          </nav>
        </aside>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
