import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Users,
  UserPlus,
  Trash2,
  LogOut,
  IdCard,
  ScrollText,
  Landmark,
  Receipt,
  ShieldCheck,
  CircleAlert,
  KeyRound,
  Check,
  Star,
  FileText,
  CalendarClock,
  BookOpen,
  Banknote,
  Wallet,
  Zap,
  LayoutGrid,
  ChartColumn,
  type LucideIcon,
} from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { LOGIN_AGE, ageFromDob, needsOwnLogin, useSession, type FamilyMember } from '@/lib/session'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DashboardShell } from '@/components/dashboard-shell'

const RELATION_KEYS = ['fsc.rel.spouse', 'fsc.rel.son', 'fsc.rel.daughter', 'fsc.rel.father', 'fsc.rel.mother', 'fsc.rel.other']

/**
 * The console's services, listed under "All Services" in the sidebar.
 * `targetId` marks the ones this profile already holds data for, so they jump
 * straight to that record; the rest open the catalogue so the citizen can apply.
 */
const SERVICES: { key: string; labelKey: string; icon: LucideIcon; targetId?: string }[] = [
  { key: 'favourites', labelKey: 'dash.tile.favourites', icon: Star },
  { key: 'applications', labelKey: 'dash.tile.applications', icon: FileText, targetId: 'sec-applications' },
  { key: 'bookings', labelKey: 'dash.tile.bookings', icon: CalendarClock },
  { key: 'certificates', labelKey: 'dash.tile.certificates', icon: ScrollText, targetId: 'sec-certificates' },
  { key: 'family', labelKey: 'dash.tile.family', icon: Users, targetId: 'sec-family' },
  { key: 'land', labelKey: 'dash.tile.land', icon: Landmark, targetId: 'sec-land' },
  { key: 'education', labelKey: 'dash.tile.education', icon: BookOpen },
  { key: 'fee', labelKey: 'dash.tile.fee', icon: Banknote },
  { key: 'wallet', labelKey: 'dash.tile.wallet', icon: Wallet },
  { key: 'utility', labelKey: 'dash.tile.utility', icon: Zap },
  { key: 'receipts', labelKey: 'dash.tile.receipts', icon: Receipt },
  { key: 'reports', labelKey: 'dash.tile.reports', icon: ChartColumn },
  { key: 'others', labelKey: 'dash.tile.others', icon: LayoutGrid },
]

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
  const { user, family, logout, addFamilyMember, removeFamilyMember } = useSession()
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  const services = useMemo(() => SERVICES.map((s) => ({ ...s, label: t(s.labelKey) })), [t])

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

          <Section id="sec-land" icon={<Landmark className="h-4.5 w-4.5" />} title={t('profile.section.land')}>
            <Row label={t('consent.done.patta')} value={t('consent.done.pattaV')} tag={t('consent.tag.linked')} />
            <Row label={t('consent.item3.s')} value="PTIN 1024 8837 21" tag={t('consent.tag.linked')} />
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
          <Section
            id="sec-family"
            icon={<Users className="h-4.5 w-4.5" />}
            title={t('profile.section.family')}
            action={
              !adding && (
                <button
                  type="button"
                  onClick={() => setAdding(true)}
                  className="inline-flex items-center gap-2 rounded-md bg-orange px-4 py-2 text-[13px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
                >
                  <UserPlus className="h-4 w-4" /> {t('fsc.add')}
                </button>
              )
            }
          >
            {adding && <AddFamilyForm onCancel={() => setAdding(false)} onSave={addFamilyMember} />}

            {family.length === 0 && !adding ? (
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

function AddFamilyForm({
  onCancel,
  onSave,
}: {
  onCancel: () => void
  onSave: (m: Omit<FamilyMember, 'id'>) => void
}) {
  const { t } = useLang()
  const [name, setName] = useState('')
  const [relation, setRelation] = useState(RELATION_KEYS[0])
  const [dob, setDob] = useState('')
  const [aadhaar, setAadhaar] = useState('')
  const [error, setError] = useState('')

  // live preview of the rule as soon as a date is entered
  const age = dob ? ageFromDob(dob) : null
  const ownLogin = dob ? needsOwnLogin(dob) : false

  function submit() {
    if (!name.trim() || !dob) {
      setError(t('fsc.err'))
      return
    }
    if (new Date(dob) > new Date()) {
      setError(t('fsc.errFuture'))
      return
    }
    onSave({
      name: name.trim(),
      relation,
      dob,
      aadhaar: aadhaar.trim() || undefined,
    })
    onCancel()
  }

  return (
    <div className="border-b border-border bg-muted/50 px-5 py-5">
      <h3 className="mb-4 text-sm font-bold text-navy">{t('fsc.addTitle')}</h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">{t('fsc.name')}</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('fsc.namePh')}
            className="w-full rounded-lg border-[1.5px] border-border bg-card px-4 py-3 text-[15px] text-ink outline-none transition-all placeholder:text-muted-foreground/70 focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">{t('fsc.relation')}</span>
          <select
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            className="w-full rounded-lg border-[1.5px] border-border bg-card px-4 py-3 text-[15px] text-ink outline-none transition-all focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)]"
          >
            {RELATION_KEYS.map((k) => (
              <option key={k} value={k}>
                {t(k)}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">{t('fsc.dob')}</span>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            max={new Date().toISOString().slice(0, 10)}
            className="w-full rounded-lg border-[1.5px] border-border bg-card px-4 py-3 text-[15px] text-ink outline-none transition-all focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">{t('fsc.aadhaar')}</span>
          <input
            value={aadhaar}
            onChange={(e) => setAadhaar(e.target.value)}
            placeholder={t('fsc.aadhaarPh')}
            inputMode="numeric"
            className="w-full rounded-lg border-[1.5px] border-border bg-card px-4 py-3 text-[15px] text-ink outline-none transition-all placeholder:text-muted-foreground/70 focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)]"
          />
        </label>
      </div>

      {/* the 5-year rule, resolved live from the date entered */}
      {age !== null && (
        <div
          className={`mt-4 flex gap-2.5 rounded-lg px-4 py-3 text-[12.5px] leading-relaxed ${
            ownLogin
              ? 'bg-status-available-soft text-status-available'
              : 'bg-status-partial-soft text-status-partial'
          }`}
        >
          {ownLogin ? (
            <KeyRound className="mt-px h-4 w-4 shrink-0" />
          ) : (
            <Users className="mt-px h-4 w-4 shrink-0" />
          )}
          <span>{ownLogin ? t('fsc.ownLoginNote', { n: LOGIN_AGE }) : t('fsc.linkedNote', { n: LOGIN_AGE })}</span>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 flex items-center gap-1.5 text-[12.5px] font-medium text-destructive">
          <CircleAlert className="h-4 w-4 shrink-0" /> {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={submit}
          className="inline-flex items-center gap-2 rounded-md bg-orange px-5 py-2.5 text-[13px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
        >
          <Check className="h-4 w-4" strokeWidth={2.5} /> {t('fsc.save')}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border-[1.5px] border-border px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
        >
          {t('fsc.cancel')}
        </button>
      </div>
    </div>
  )
}
