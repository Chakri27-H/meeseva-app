import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { CATALOGUE } from '@/lib/catalogue'
import { CATEGORY_ICON } from '@/lib/category-meta'
import { catName, type Lang } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { NAV, isNavActive } from './nav-data'

export function DesktopNav({
  pathname,
  hash,
  overlay,
  t,
  lang,
  goHome,
}: {
  pathname: string
  hash: string
  overlay: boolean
  t: (key: string) => string
  lang: Lang
  goHome: () => void
}) {
  const linkClass = (active: boolean) =>
    cn(
      'group relative flex items-center gap-1.5 whitespace-nowrap py-2 text-[15px] font-medium transition-colors',
      overlay
        ? active
          ? 'text-white'
          : 'text-white/75 hover:text-white'
        : active
          ? 'text-brand'
          : 'text-ink hover:text-brand',
    )

  const underlineClass = (active: boolean) =>
    cn(
      'absolute bottom-0 left-0 h-0.5 transition-all duration-300',
      overlay ? 'bg-orange' : 'bg-brand',
      active ? 'right-0' : 'right-full group-hover:right-0',
    )

  return (
    <nav className="hidden min-w-0 items-center gap-5 xl:flex">
      {NAV.map((item) => {
        const active = isNavActive(item.to, pathname, hash)
        const inner = (
          <>
            {t(item.key)}
            {item.hasMenu && (
              <ChevronDown className="h-3.5 w-3.5 opacity-55 transition-transform duration-200 group-hover:rotate-180" />
            )}
            <span className={underlineClass(active)} />
          </>
        )

        if (!item.hasMenu) {
          return (
            <Link key={item.key} to={item.to} onClick={item.to === '/' ? goHome : undefined} className={linkClass(active)}>
              {inner}
            </Link>
          )
        }

        return (
          <div key={item.key} className="group/menu relative">
            <Link to={item.to} className={linkClass(active)}>
              {inner}
            </Link>
            {/* mega menu: every life stage, one hover away */}
            <div className="invisible absolute left-0 top-full z-50 w-[760px] pt-3 opacity-0 transition-all duration-150 group-hover/menu:visible group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:opacity-100">
              <div className="rounded-2xl border border-border bg-card p-3 shadow-[0_24px_60px_rgba(1,30,20,0.18)]">
                <p className="px-2 pb-2 pt-1 text-[11.5px] font-semibold tracking-wide text-muted-foreground uppercase">
                  {t('nav.allServices')}
                </p>
                <div className="grid grid-cols-3 gap-1">
                  {CATALOGUE.map((c) => {
                    const Icon = CATEGORY_ICON[c.id]
                    return (
                      <Link
                        key={c.id}
                        to="/#allcats"
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] font-medium text-ink transition-colors hover:bg-muted hover:text-brand"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                          <Icon className="h-4 w-4" strokeWidth={1.8} />
                        </span>
                        {catName(lang, c.id, c.name)}
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </nav>
  )
}
