import { useRef, useState } from 'react'
import { CATALOGUE } from '@/lib/catalogue'
import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { CatalogueSection } from '@/components/catalogue-section'
// import { Stats } from '@/components/ui/statistics-card'
import { LeaderSection } from '@/components/leader-section'
import { SiteFooter } from '@/components/site-footer'
import { CategoryDetail } from '@/components/category-detail'
import { ConsentModal } from '@/components/consent-modal'
import { ScrollDownButton } from '@/components/scroll-down-button'

export function LandingPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [consent, setConsent] = useState<{ open: boolean; service: string }>({ open: false, service: '' })
  const [search, setSearch] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  const category = activeCategory ? CATALOGUE.find((c) => c.id === activeCategory) ?? null : null

  function openCategory(id: string) {
    setActiveCategory(id)
    window.scrollTo({ top: 0 })
  }

  function goHome() {
    setActiveCategory(null)
    window.scrollTo({ top: 0 })
  }

  function scrollToId(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  function focusSearch() {
    if (activeCategory) {
      setActiveCategory(null)
      requestAnimationFrame(() => {
        scrollToId('allcats')
        searchRef.current?.focus()
      })
    } else {
      scrollToId('allcats')
      searchRef.current?.focus()
    }
  }

  return (
    <div id="top">
      <SiteHeader
        overlay={!category}
        onOpenConsent={() => setConsent({ open: true, service: '' })}
        onGoHome={goHome}
      />

      {category ? (
        <main id="main-content" tabIndex={-1}>
          <CategoryDetail
            category={category}
            onGoHome={goHome}
            onOpenConsent={(svc) => setConsent({ open: true, service: svc })}
          />
        </main>
      ) : (
        <main id="main-content" tabIndex={-1}>
          <HeroSection
            onOpenCategory={openCategory}
            search={search}
            onSearchChange={setSearch}
            onSubmitSearch={focusSearch}
            onExploreAll={() => scrollToId('allcats')}
          />
          <CatalogueSection
            ref={searchRef}
            query={search}
            onQueryChange={setSearch}
            onOpenCategory={openCategory}
            onOpenConsent={(svc) => setConsent({ open: true, service: svc })}
          />
          {/* <Stats /> */}
          <LeaderSection />
          <ScrollDownButton targetId="allcats" />
        </main>
      )}

      <SiteFooter onGoHome={goHome} />

      <ConsentModal
        open={consent.open}
        service={consent.service}
        onClose={() => setConsent({ open: false, service: '' })}
      />
    </div>
  )
}
