import { Sun, Moon, Globe, Phone } from 'lucide-react'
import { useA11y, type Theme, type TextSize } from '@/lib/a11y'
import { useLang, type Lang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const LANG_LABEL: Record<Lang, string> = { en: 'English', te: 'తెలుగు' }

const LEADERS = [
  { img: '/images/Revanth reddy.jpg', roleKey: 'leader.cm.role', nameKey: 'leader.cm.name' },
  { img: '/images/Sridhar babu.webp', roleKey: 'leader.it.role', nameKey: 'leader.it.name' },
]

/**
 * One segmented-control button. Fixed height so every control in the bar shares
 * a box: the A / A+ labels differ in font size on purpose, and without this
 * their active pills would come out different heights.
 */
function Segment({
  active,
  label,
  title,
  onClick,
  className,
}: {
  active: boolean
  label: React.ReactNode
  title: string
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      aria-pressed={active}
      className={cn(
        'inline-flex h-7 min-w-[28px] items-center justify-center rounded px-2.5 font-medium leading-none transition-colors',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
        active ? 'bg-white text-brand-deep' : 'text-white/80 hover:bg-white/15 hover:text-white',
        className,
      )}
    >
      {label}
    </button>
  )
}

function Divider({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('h-4 w-px shrink-0 bg-white/25', className)} />
}

/**
 * Light/dark switch. The track is sized from one number so the knob always
 * lands exactly on an icon: two 22px cells inside 3px padding, and the knob
 * slides by exactly one cell width.
 */
function ThemeToggle({ isDark, onToggle, label, switchLabel }: {
  isDark: boolean
  onToggle: () => void
  label: string
  switchLabel: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={switchLabel}
      title={label}
      onClick={onToggle}
      className="relative inline-flex h-7 w-[50px] shrink-0 items-center rounded-full bg-white/90 p-[3px] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {/* knob: starts over the sun, slides one cell (22px) to sit over the moon */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-brand shadow-sm transition-transform duration-300 ease-out',
          isDark && 'translate-x-[22px]',
        )}
      />
      <span className="relative z-10 grid h-[22px] w-[22px] shrink-0 place-items-center">
        <Sun aria-hidden="true" className={cn('h-3.5 w-3.5', isDark ? 'text-navy/55' : 'text-brand-foreground')} />
      </span>
      <span className="relative z-10 grid h-[22px] w-[22px] shrink-0 place-items-center">
        <Moon aria-hidden="true" className={cn('h-3.5 w-3.5', isDark ? 'text-brand-foreground' : 'text-navy/55')} />
      </span>
    </button>
  )
}

/**
 * Persistent accessibility toolbar, rendered once above the router so it stays
 * visible and constant on every page.
 */
export function AccessibilityBar() {
  const { textSize, setTextSize, theme, setTheme } = useA11y()
  const { t, lang, setLang } = useLang()

  const textOptions: { value: TextSize; label: string; className: string; title: string }[] = [
    { value: 'default', label: 'A', className: 'text-[12.5px]', title: t('a11y.textDefault') },
    { value: 'large', label: 'A+', className: 'text-[15px]', title: t('a11y.textLarge') },
  ]

  const isDark = theme === 'dark'
  const nextTheme: Theme = isDark ? 'light' : 'dark'
  const themeLabel = isDark ? t('a11y.themeToLight') : t('a11y.themeToDark')

  return (
    <nav
      aria-label={t('a11y.title')}
      className="fixed inset-x-0 top-0 z-[60] h-[var(--a11y-bar-h)] border-b border-white/15 bg-brand-deep text-white"
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center gap-2.5 overflow-x-auto px-4 text-[12.5px] sm:gap-3.5 sm:px-8">
        {/* every control in one left-hand cluster */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
          {/* text size */}
          <div className="flex shrink-0 items-center gap-1" role="group" aria-label={t('a11y.textSize')}>
            {textOptions.map((o) => (
              <Segment
                key={o.value}
                active={textSize === o.value}
                label={o.label}
                title={o.title}
                onClick={() => setTextSize(o.value)}
                className={o.className}
              />
            ))}
          </div>

          <Divider />

          <ThemeToggle
            isDark={isDark}
            onToggle={() => setTheme(nextTheme)}
            label={themeLabel}
            switchLabel={t('a11y.themeSwitch')}
          />

          <Divider />

          {/* helpline, moved up from the old utility bar */}
          <a
            href="tel:18001234567"
            className="inline-flex h-7 shrink-0 items-center gap-2 whitespace-nowrap rounded px-1 text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-orange" strokeWidth={2} />
            <span className="hidden sm:inline">{t('util.callOn')}</span> 1800 123 4567
          </a>

          <Divider />

          <div className="flex shrink-0 items-center gap-1" role="group" aria-label={t('a11y.language')}>
            <Globe aria-hidden="true" className="mr-0.5 h-3.5 w-3.5 shrink-0 text-white/60" />
            {(['en', 'te'] as const).map((l) => (
              <Segment
                key={l}
                active={lang === l}
                label={LANG_LABEL[l]}
                title={LANG_LABEL[l]}
                onClick={() => setLang(l)}
                className="whitespace-nowrap"
              />
            ))}
            {/* Urdu is listed but inert: there is no dictionary behind it yet,
                so it is deliberately not part of the Lang union. */}
            <span
              lang="ur"
              aria-disabled="true"
              title={t('a11y.langUnavailable')}
              className="inline-flex h-7 min-w-[28px] cursor-not-allowed items-center justify-center whitespace-nowrap rounded px-2.5 font-medium leading-none text-white/35"
            >
              اردو
            </span>
          </div>
        </div>

        {/* state leadership, holding the right edge */}
        <div className="ml-auto hidden shrink-0 items-center gap-6 xl:flex">
          {LEADERS.map((l) => (
            <span key={l.img} className="flex items-center gap-2.5 whitespace-nowrap">
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-white/30">
                <img
                  src={l.img}
                  alt={t(l.nameKey)}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </span>
              <span className="leading-tight">
                <span className="block text-[9.5px] uppercase tracking-[0.12em] text-white/45">
                  {t(l.roleKey)}
                </span>
                <span className="block text-[12px] font-semibold text-white">{t(l.nameKey)}</span>
              </span>
            </span>
          ))}
        </div>
      </div>
    </nav>
  )
}
