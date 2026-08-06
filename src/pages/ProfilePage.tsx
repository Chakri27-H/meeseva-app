import { useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Users,
  Trash2,
  LogOut,
  IdCard,
  ScrollText,
  Receipt,
  ShieldCheck,
  KeyRound,
} from 'lucide-react'
import { CATALOGUE, bandCount } from '@/lib/catalogue'
import { CATEGORY_ICON } from '@/lib/category-meta'
import { useLang, catName } from '@/lib/i18n'
import { LOGIN_AGE, ageFromDob, needsOwnLogin, useSession, type FamilyMember } from '@/lib/session'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DashboardShell } from '@/components/dashboard-shell'

/**
 * Where a live service hands off. Give a life stage its own deep link here once
 * one is known; until then they all open the portal home.
 */
const OLD_MEESEVA_URL = 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm'

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const CERTIFICATES = [
  { label: 'consent.done.caste', value: 'BC-D · 2019' },
  { label: 'consent.done.income', value: '₹1,80,000 · 2025' },
  { label: 'consent.item2.t', value: 'Residence · 2021' },
]

const APPLICATIONS = [
  { label: 'Income certificate renewal', value: '12 Mar 2025 · ₹45' },
  { label: 'Pattadhar passbook correction', value: '02 Nov 2024 · ₹35' },
  { label: 'Caste certificate (duplicate)', value: '18 Jun 2024 · ₹45' },
]

function Section({
  id,
  icon,
  title,
  children,
  action,
}: {
  id?: string
  icon: React.ReactNode
  title: string
  children: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-32 overflow-hidden rounded-2xl border border-border bg-card">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-navy">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-soft text-brand">{icon}</span>
          {title}
        </h2>
        {action}
      </header>
      {children}
    </section>
  )
}

function Row({ label, value, tag }: { label: string; value: string; tag?: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-2 border-b border-border px-5 py-3.5 text-[13.5px] last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <b className="text-right font-medium text-ink">
        {value}
        {tag && <span className="ml-1.5 text-[11px] font-semibold text-status-available">{tag}</span>}
      </b>
    </div>
  )
}

export function ProfilePage() {
  const { t, lang } = useLang()
  const { user, family, logout, removeFamilyMember } = useSession()
  const navigate = useNavigate()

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

  return (
    <div id="top">
      <DashboardShell services={services} onShowProfile={() => scrollTo('sec-identity')}>
        <div id="dash-home" className="mx-auto max-w-[1100px] px-5 py-8 sm:px-8">
        {/* profile bar */}
        <div className="flex flex-wrap items-center gap-5 rounded-2xl bg-navy px-6 py-6 text-white">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-orange text-2xl font-bold text-orange-foreground">
            {user.initials}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold text-white">{user.name}</h1>
            <p className="mt-0.5 text-[13px] text-white/70">
              {t('profile.f.meesevaId')} {user.meesevaId} · {t('profile.f.fsc')} {user.fscId} · {user.mobile}
            </p>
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
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/35 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <LogOut className="h-4 w-4" /> {t('profile.logout')}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Section id="sec-identity" icon={<IdCard className="h-4.5 w-4.5" />} title={t('profile.section.identity')}>
            <Row label={t('profile.f.name')} value={user.name} tag={t('consent.tag.verified')} />
            <Row label={t('profile.f.dob')} value={dobLabel} tag={t('consent.tag.verified')} />
            <Row label={t('profile.f.gender')} value={t('profile.gender.male')} />
            <Row label={t('profile.f.aadhaar')} value={user.aadhaarMasked} tag={t('consent.tag.verified')} />
            <Row label={t('profile.f.mobile')} value={user.mobile} />
            <Row label={t('profile.f.address')} value={user.address} />
          </Section>

          <Section
            id="sec-certificates"
            icon={<ScrollText className="h-4.5 w-4.5" />}
            title={t('profile.section.certificates')}
          >
            {CERTIFICATES.map((c) => (
              <Row key={c.label} label={t(c.label)} value={c.value} tag={t('consent.tag.onRecord')} />
            ))}
          </Section>

          <Section
            id="sec-applications"
            icon={<Receipt className="h-4.5 w-4.5" />}
            title={t('profile.section.applications')}
          >
            {APPLICATIONS.map((a) => (
              <Row key={a.label} label={a.label} value={a.value} />
            ))}
          </Section>
        </div>

        {/* FSC, family members */}
        <div className="mt-6">
          <Section id="sec-family" icon={<Users className="h-4.5 w-4.5" />} title={t('profile.section.family')}>
            {family.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-muted-foreground">{t('profile.empty.family')}</p>
            ) : (
              family.map((m) => <FamilyRow key={m.id} member={m} onRemove={() => removeFamilyMember(m.id)} />)
            )}
          </Section>
        </div>
        </div>
      </DashboardShell>
    </div>
  )
}

/** One family member, badged by whether the 5-year rule gives them their own login. */
function FamilyRow({ member, onRemove }: { member: FamilyMember; onRemove: () => void }) {
  const { t } = useLang()
  const age = ageFromDob(member.dob)
  const ownLogin = needsOwnLogin(member.dob)

  return (
    <div className="flex flex-wrap items-center gap-4 border-b border-border px-5 py-4 last:border-0">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-[13px] font-bold text-brand">
        {member.name
          .split(' ')
          .map((w) => w[0])
          .slice(0, 2)
          .join('')
          .toUpperCase()}
      </span>

      <div className="min-w-0 flex-1">
        <b className="block text-[14.5px] font-semibold text-navy">{member.name}</b>
        <span className="block text-[12.5px] text-muted-foreground">
          {t(member.relation)} · {age !== null && age < 1 ? t('fsc.ageUnder1') : t('fsc.age', { n: age ?? 0 })}
          {member.aadhaar ? ` · ${member.aadhaar}` : ''}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span
          title={
            ownLogin ? t('fsc.ownLoginNote', { n: LOGIN_AGE }) : t('fsc.linkedNote', { n: LOGIN_AGE })
          }
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold ${
            ownLogin
              ? 'bg-status-available-soft text-status-available'
              : 'bg-status-partial-soft text-status-partial'
          }`}
        >
          {ownLogin ? <KeyRound className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
          {ownLogin ? t('fsc.ownLogin') : t('fsc.linked')}
        </span>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${t('fsc.remove')} ${member.name}`}
          className="text-muted-foreground transition-colors hover:text-destructive"
        >
          <Trash2 className="h-4.5 w-4.5" />
        </button>
      </div>
    </div>
  )
}
