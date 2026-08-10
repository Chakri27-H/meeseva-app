import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Users, IdCard, ScrollText, ShieldCheck, KeyRound, LogOut } from 'lucide-react'
import { CATALOGUE, bandCount } from '@/lib/catalogue'
import { CATEGORY_ICON } from '@/lib/category-meta'
import { useLang, catName } from '@/lib/i18n'
import { useSession, type CertHit } from '@/lib/session'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DashboardShell } from '@/components/dashboard-shell'
import { Section } from '@/components/profile/section'
import { Row } from '@/components/profile/row'
import { FamilyLookupCard } from '@/components/profile/family-lookup-card'
import { CertificateRow } from '@/components/profile/certificate-row'
import { CertificatePreviewModal } from '@/components/profile/certificate-preview-modal'

/**
 * Where a live service hands off. Give a life stage its own deep link here once
 * one is known; until then they all open the portal home.
 */
const OLD_MEESEVA_URL = 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm'

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function ProfilePage() {
  const { t, lang } = useLang()
  const { user, logout, familyMembers, certHits } = useSession()
  const navigate = useNavigate()
  const [previewHit, setPreviewHit] = useState<CertHit | null>(null)

  /* One entry per life stage, live-ness taken straight from the catalogue, so
     the sidebar tracks the confirmed live list without a second hand-kept map. */
  const services = useMemo(
    () =>
      CATALOGUE.map((c) => {
        const liveCount = bandCount(c, 'available')
        return {
          key: c.id,
          label: catName(lang, c.id, c.name),
          icon: CATEGORY_ICON[c.id],
          liveCount,
          href: liveCount > 0 ? OLD_MEESEVA_URL : undefined,
        }
      }),
    [lang],
  )

  useEffect(() => {
    const prev = document.title
    document.title = 'My MeeSeva Profile | Government of Telangana'
    return () => {
      document.title = prev
    }
  }, [])

  // nobody is signed in, send them back to the landing page to log in
  if (!user) {
    return (
      <div id="top">
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="mx-auto max-w-[720px] px-5 py-28 text-center sm:px-8">
          <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-brand">
            <KeyRound className="h-7 w-7" />
          </span>
          <h1 className="text-2xl font-extrabold text-navy">{t('consent.login.h')}</h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{t('consent.login.p')}</p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-orange px-7 py-3.5 text-sm font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
          >
            <ArrowLeft className="h-4 w-4" /> {t('profile.back')}
          </Link>
        </main>
        <SiteFooter onGoHome={() => navigate('/')} />
      </div>
    )
  }

  const dobLabel = new Date(user.dob).toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  // drives both whether the certificates card renders and whether identity
  // shares a 2-up row with it or takes the full width on its own
  const hasCertHits = certHits !== null && certHits.length > 0

  // no real source for meesevaId/fscId/mobile once login pulls from the actual Aadhaar API
  const subtitleParts = [
    user.meesevaId && `${t('profile.f.meesevaId')} ${user.meesevaId}`,
    user.fscId && `${t('profile.f.fsc')} ${user.fscId}`,
    user.mobile,
  ].filter(Boolean)

  return (
    <div id="top">
      <DashboardShell services={services} onShowProfile={() => scrollTo('sec-identity')}>
        <div id="dash-home" className="mx-auto max-w-[1100px] px-5 py-8 sm:px-8">
          {/* profile bar */}
          <div className="flex flex-wrap items-center gap-5 rounded-2xl bg-navy px-6 py-6 text-white">
            {user.photoDataUri ? (
              <img
                src={user.photoDataUri}
                alt=""
                className="h-16 w-16 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-orange text-2xl font-bold text-orange-foreground">
                {user.initials}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-extrabold text-white">{user.name}</h1>
              {subtitleParts.length > 0 && (
                <p className="mt-0.5 text-[13px] text-white/70">{subtitleParts.join(' · ')}</p>
              )}
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11.5px] font-semibold text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
                {user.loggedInWith === 'aadhaar' ? t('profile.loggedInAadhaar') : t('profile.loggedInPassword')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                logout()
                navigate('/')
              }}
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/35 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
            >
              <LogOut className="h-4 w-4" /> {t('profile.logout')} 
            </button>
          </div>

          <div className={`mt-6 grid grid-cols-1 gap-6 ${hasCertHits ? 'lg:grid-cols-2' : ''}`}>
            <Section id="sec-identity" icon={<IdCard className="h-4.5 w-4.5" />} title={t('profile.section.identity')}>
              <Row label={t('profile.f.name')} value={user.name} tag={t('consent.tag.verified')} />
              <Row label={t('profile.f.dob')} value={dobLabel} tag={t('consent.tag.verified')} />
              <Row label={t('profile.f.gender')} value={t(`profile.gender.${user.gender}`)} tag={t('consent.tag.verified')} />
              <Row label={t('profile.f.aadhaar')} value={user.aadhaarMasked} tag={t('consent.tag.verified')} />
              {user.mobile && <Row label={t('profile.f.mobile')} value={user.mobile} />}
              <Row label={t('profile.f.address')} value={user.address} tag={t('consent.tag.verified')} />
            </Section>

            {hasCertHits && (
              <Section
                id="sec-certificates"
                icon={<ScrollText className="h-4.5 w-4.5" />}
                title={t('profile.section.certificates')}
              >
                {certHits.map((hit) => (
                  <CertificateRow
                    key={`${hit.type}-${hit.record.Transaction_Id}`}
                    label={hit.label}
                    record={hit.record}
                    onPreview={() => setPreviewHit(hit)}
                  />
                ))}
              </Section>
            )}
          </div>

          {/* FSC, family members — only rendered once the post-login fetch actually returns some */}
          {familyMembers !== null && familyMembers.length > 0 && (
            <div className="mt-6">
              <Section id="sec-family" icon={<Users className="h-4.5 w-4.5" />} title={t('profile.section.family')}>
                {familyMembers.map((m) => (
                  <FamilyLookupCard key={m.sno} member={m} />
                ))}
              </Section>
            </div>
          )}

          <CertificatePreviewModal
            record={previewHit?.record ?? null}
            label={previewHit?.label ?? ''}
            onClose={() => setPreviewHit(null)}
          />
        </div>
      </DashboardShell>
    </div>
  )
}
