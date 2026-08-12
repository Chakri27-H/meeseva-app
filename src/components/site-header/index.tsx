import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, CircleUserRound } from 'lucide-react'
import { MeeSevaLogo } from '../meeseva-logo'
import { useLang } from '@/lib/i18n'
import { useSession } from '@/lib/session'
import { useConsentModal } from '@/lib/consent-modal'
import { cn } from '@/lib/utils'
import { DesktopNav } from './desktop-nav'
import { MobileMenu } from './mobile-menu'

export function SiteHeader({
  onGoHome,
  overlay = false,
}: {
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
  const { t, lang } = useLang()
  const { user } = useSession()
  const { openConsent } = useConsentModal()
  const { pathname, hash } = useLocation()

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
    // single header: logo and tabs together on the left, actions right.
    // No wrapper div here on purpose: a sticky element only has room to stick
    // within its containing block, so `header` must be a direct child of the
    // full-height page, not of a div that's sized to the header alone.
    <header
      className={cn(
        'transition-colors duration-300',
        overlay
          ? cn(
              'fixed inset-x-0 top-[var(--a11y-bar-h)] z-40',
              scrolled ? 'border-b border-white/10 bg-brand-deep/90 backdrop-blur-md' : 'bg-transparent',
            )
          : 'sticky top-[var(--a11y-bar-h)] z-30 border-b border-border bg-background/90 backdrop-blur-md backdrop-saturate-150',
      )}
    >
      <div className="mx-auto flex h-[78px] max-w-[1440px] items-center gap-5 px-5 sm:px-8">
        <Link to="/" onClick={goHome} aria-label="MeeSeva home" className="shrink-0">
          <MeeSevaLogo onLight={!overlay} />
        </Link>

        <DesktopNav pathname={pathname} hash={hash} overlay={overlay} t={t} lang={lang} goHome={goHome} />

        <div className="ml-auto flex shrink-0 items-center gap-4 sm:gap-5">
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
              onClick={() => openConsent()}
              className="hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-orange-foreground transition-all hover:bg-[#d85f22] hover:shadow-[0_10px_24px_rgba(234,106,42,0.28)] md:inline-flex"
            >
              <CircleUserRound className="h-4.5 w-4.5" strokeWidth={2} /> {t('cta.login')}
            </button>
          )}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={cn('grid cursor-pointer place-items-center xl:hidden', overlay ? 'text-white' : 'text-navy')}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <MobileMenu
          pathname={pathname}
          hash={hash}
          t={t}
          lang={lang}
          user={user}
          goHome={goHome}
          onClose={() => setOpen(false)}
        />
      )}
    </header>
  )
}
