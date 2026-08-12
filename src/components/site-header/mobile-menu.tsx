import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, CircleUserRound } from 'lucide-react'
import { CATALOGUE } from '@/lib/catalogue'
import { CATEGORY_ICON } from '@/lib/category-meta'
import { catName, type Lang } from '@/lib/i18n'
import type { Citizen } from '@/lib/session'
import { useConsentModal } from '@/lib/consent-modal'
import { cn } from '@/lib/utils'
import { NAV, isNavActive } from './nav-data'

export function MobileMenu({
  pathname,
  hash,
  t,
  lang,
  user,
  goHome,
  onClose,
}: {
  pathname: string
  hash: string
  t: (key: string) => string
  lang: Lang
  user: Citizen | null
  goHome: () => void
  onClose: () => void
}) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const { openConsent } = useConsentModal()

  return (
    <div className="border-t border-border bg-background xl:hidden">
      <nav className="mx-auto flex max-w-[1440px] flex-col px-5 py-3 sm:px-8">
        {NAV.map((item) => {
          const active = isNavActive(item.to, pathname, hash)
          const rowClass = cn(
            'flex items-center justify-between border-b border-border py-3 text-[15px] font-medium last:border-0',
            active ? 'text-brand' : 'text-ink hover:text-brand',
          )

          if (!item.hasMenu) {
            return (
              <Link
                key={item.key}
                to={item.to}
                onClick={() => {
                  onClose()
                  if (item.to === '/') goHome()
                }}
                className={rowClass}
              >
                {t(item.key)}
              </Link>
            )
          }

          return (
            <div key={item.key} className="border-b border-border last:border-0">
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                className={cn(rowClass, 'w-full cursor-pointer border-0 text-left')}
              >
                {t(item.key)}
                <ChevronDown
                  className={cn('h-4 w-4 opacity-60 transition-transform duration-200', servicesOpen && 'rotate-180')}
                />
              </button>
              {servicesOpen && (
                <div className="grid grid-cols-2 gap-1 pb-3">
                  {CATALOGUE.map((c) => {
                    const Icon = CATEGORY_ICON[c.id]
                    return (
                      <Link
                        key={c.id}
                        to="/#allcats"
                        onClick={onClose}
                        className="flex items-center gap-2 rounded-lg px-2 py-2 text-[13px] font-medium text-ink hover:text-brand"
                      >
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </span>
                        {catName(lang, c.id, c.name)}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
        {user ? (
          <Link
            to="/profile"
            onClick={onClose}
            className="mt-3 flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground"
          >
            <CircleUserRound className="h-4.5 w-4.5" strokeWidth={2} /> {t('cta.myProfile')}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => {
              onClose()
              openConsent()
            }}
            className="mt-3 flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground"
          >
            <CircleUserRound className="h-4.5 w-4.5" strokeWidth={2} /> {t('cta.login')}
          </button>
        )}
      </nav>
    </div>
  )
}
