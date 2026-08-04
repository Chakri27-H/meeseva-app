import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  House,
  UserRound,
  Download,
  Bell,
  Phone,
  MessageSquare,
  CreditCard,
  Car,
  TrendingUp,
  Building2,
  Building,
  Zap,
  Printer,
  LayoutGrid,
  Menu,
  X,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react'
import { MeeSevaLogo } from './meeseva-logo'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

/**
 * Dashboard chrome modelled on the official MeeSeva operator console: a
 * department bar across the top and a fixed side nav.
 *
 * Only the entries backed by data the portal actually pulled are live; the rest
 * are rendered disabled rather than hidden, so the shape of the real console is
 * visible without implying features that do not exist yet.
 */

export type NavItem = {
  key: string
  label: string
  icon: LucideIcon
  /** live entries either navigate or run an action; everything else is inert */
  to?: string
  onClick?: () => void
  targetId?: string
}

export type ServiceItem = {
  key: string
  label: string
  icon: LucideIcon
  /** set when this profile already holds the data, so it jumps to that section */
  targetId?: string
}

const DEPARTMENTS: { key: string; label: string; icon: LucideIcon }[] = [
  { key: 'tsrta', label: 'TSRTA', icon: Car },
  { key: 'revenue', label: 'REVENUE', icon: TrendingUp },
  { key: 'ghmc', label: 'GHMC', icon: Building2 },
  { key: 'cdma', label: 'EMUNICIPAL-CDMA', icon: Building },
  { key: 'tgspdcl', label: 'TGSPDCL', icon: Zap },
  { key: 'viewprint', label: 'VIEW / PRINT', icon: Printer },
]

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** Department strip. Only "All Services" leads anywhere in this build. */
function DepartmentBar() {
  const { t } = useLang()

  return (
    <div className="sticky top-[var(--a11y-bar-h)] z-30 border-b border-white/10 bg-navy">
      <div className="flex items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
        <Link to="/" aria-label="MeeSeva home" className="mr-2 hidden shrink-0 lg:block">
          <MeeSevaLogo onLight={false} className="scale-90" />
        </Link>

        <div className="flex flex-1 items-center justify-around gap-1">
          {DEPARTMENTS.map((d) => {
            const Icon = d.icon
            return (
              <span
                key={d.key}
                aria-disabled="true"
                title={t('dash.unavailable')}
                className="flex min-w-[86px] cursor-not-allowed flex-col items-center gap-1.5 rounded px-2 py-1.5 text-white/35"
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
                <span className="whitespace-nowrap text-[10.5px] font-semibold tracking-wide">{d.label}</span>
              </span>
            )
          })}

          {/* the one department action this build can honour */}
          <Link
            to="/"
            className="flex min-w-[86px] shrink-0 flex-col items-center gap-1.5 rounded px-2 py-1.5 text-white transition-colors hover:bg-white/10"
          >
            <LayoutGrid className="h-5 w-5" strokeWidth={1.75} />
            <span className="whitespace-nowrap text-[10.5px] font-semibold tracking-wide">
              {t('dash.allServices')}
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}

/**
 * The service menu, always reachable from the sidebar. Entries this profile
 * already holds data for jump to that section. The rest are disabled until they
 * have pages of their own, rather than being pointed at the public catalogue,
 * which is not where a citizen expects a service link to land.
 */
function ServiceGroup({ services, onNavigate }: { services: ServiceItem[]; onNavigate?: () => void }) {
  const { t } = useLang()
  const [open, setOpen] = useState(true)

  return (
    <div className="border-y border-white/10 py-1">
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
            const shared =
              'flex w-full items-center gap-2.5 py-2 pl-11 pr-4 text-left text-[13px] transition-colors hover:bg-white/10 hover:text-white'
            return (
              <li key={s.key}>
                {s.targetId ? (
                  <button
                    type="button"
                    onClick={() => {
                      scrollToSection(s.targetId!)
                      onNavigate?.()
                    }}
                    className={cn(shared, 'text-white/85')}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-orange" strokeWidth={1.8} />
                    <span className="flex-1">{s.label}</span>
                    {/* this profile already carries the record */}
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange" title={t('dash.onRecord')} />
                  </button>
                ) : (
                  <span
                    aria-disabled="true"
                    title={t('dash.unavailable')}
                    className="flex w-full cursor-not-allowed items-center gap-2.5 py-2 pl-11 pr-4 text-left text-[13px] text-white/30"
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                    <span className="flex-1">{s.label}</span>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function SideNav({
  items,
  services,
  activeKey,
  onNavigate,
}: {
  items: NavItem[]
  services: ServiceItem[]
  activeKey: string
  onNavigate?: () => void
}) {
  const { t } = useLang()

  return (
    <nav aria-label={t('dash.sidebarLabel')} className="flex flex-col py-2">
      {items.map((item) => {
        if (item.key === '__services') {
          return <ServiceGroup key={item.key} services={services} onNavigate={onNavigate} />
        }
        const Icon = item.icon
        const live = Boolean(item.to || item.onClick || item.targetId)
        const active = item.key === activeKey

        const inner = (
          <>
            <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.9} />
            <span className="flex-1 text-[14px] font-medium">{item.label}</span>
            {!live && <ChevronRight className="h-3.5 w-3.5 opacity-40" />}
          </>
        )

        const base = 'flex w-full items-center gap-3 px-5 py-3 text-left transition-colors'

        if (!live) {
          return (
            <span
              key={item.key}
              aria-disabled="true"
              title={t('dash.unavailable')}
              className={cn(base, 'cursor-not-allowed text-white/30')}
            >
              {inner}
            </span>
          )
        }

        if (item.to) {
          return (
            <Link
              key={item.key}
              to={item.to}
              onClick={onNavigate}
              className={cn(base, 'text-white/80 hover:bg-white/10 hover:text-white')}
            >
              {inner}
            </Link>
          )
        }

        return (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              if (item.targetId) scrollToSection(item.targetId)
              item.onClick?.()
              onNavigate?.()
            }}
            className={cn(
              base,
              active ? 'bg-white/12 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white',
            )}
          >
            {inner}
          </button>
        )
      })}
    </nav>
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

  const items: NavItem[] = [
    { key: 'home', label: t('dash.nav.home'), icon: House, targetId: 'dash-home' },
    { key: 'profile', label: t('dash.nav.profile'), icon: UserRound, onClick: onShowProfile },
    // rendered by SideNav as the expandable service menu
    { key: '__services', label: t('dash.nav.allServices'), icon: LayoutGrid },
    { key: 'downloads', label: t('dash.nav.downloads'), icon: Download },
    { key: 'notifications', label: t('dash.nav.notifications'), icon: Bell },
    { key: 'contact', label: t('dash.nav.contact'), icon: Phone },
    { key: 'feedback', label: t('dash.nav.feedback'), icon: MessageSquare },
    { key: 'bank', label: t('dash.nav.bank'), icon: CreditCard },
  ]

  return (
    <div className="min-h-screen bg-muted/40">
      <DepartmentBar />

      {/* mobile side-nav trigger */}
      <div className="sticky top-[calc(var(--a11y-bar-h)+60px)] z-20 border-b border-border bg-card px-4 py-2 lg:hidden">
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
        <aside
          className={cn(
            'w-full shrink-0 bg-navy lg:sticky lg:top-[calc(var(--a11y-bar-h)+60px)] lg:block lg:h-[calc(100vh-var(--a11y-bar-h)-60px)] lg:w-[230px] lg:overflow-y-auto',
            menuOpen ? 'block' : 'hidden',
          )}
        >
          <SideNav items={items} services={services} activeKey="home" onNavigate={() => setMenuOpen(false)} />
        </aside>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
