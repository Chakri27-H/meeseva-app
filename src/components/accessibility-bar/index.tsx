import { Sun, Moon, Phone } from 'lucide-react'
import { useA11y, type Theme, type TextSize } from '@/lib/a11y'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Segment } from './segment'
import { LeaderStrip } from './leader-strip'
import { LanguageGroup } from './language-group'

function Divider({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('h-4 w-px shrink-0 bg-white/25', className)} />
}

/**
 * Light/dark switch. The track is sized from one number so the knob always
 * lands exactly on an icon: two 22px cells inside 3px padding, and the knob
 * slides by exactly one cell width.
 */
function ThemeToggle({
  isDark,
  onToggle,
  label,
  switchLabel,
}: {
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
      className="relative inline-flex h-7 w-[50px] shrink-0 cursor-pointer items-center rounded-full bg-white/90 p-[3px] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

function TextSizeGroup({
  textSize,
  setTextSize,
  options,
  label,
}: {
  textSize: TextSize
  setTextSize: (v: TextSize) => void
  options: { value: TextSize; label: string; className: string; title: string }[]
  label: string
}) {
  return (
    <div className="flex shrink-0 items-center gap-0.5 sm:gap-1" role="group" aria-label={label}>
      {options.map((o) => (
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
  )
}

function HelplineLink({ callOnLabel }: { callOnLabel: string }) {
  const number = '1800 123 4567'
  return (
    <a
      href="tel:18001234567"
      aria-label={`${callOnLabel} ${number}`}
      title={`${callOnLabel} ${number}`}
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:gap-2 sm:px-1"
    >
      <Phone aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-orange" strokeWidth={2} />
      <span className="hidden whitespace-nowrap sm:inline">
        {callOnLabel} {number}
      </span>
    </a>
  )
}

/**
 * Persistent accessibility toolbar, rendered once above the router so it stays
 * visible and constant on every page. Single-row at every breakpoint; items
 * compact progressively on narrow screens (short lang codes, icon-only phone).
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
      <div className="mx-auto flex h-full max-w-[1440px] items-center gap-1.5 overflow-x-auto px-3 text-[12.5px] [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-3.5 sm:px-8 [&::-webkit-scrollbar]:hidden">
        <LeaderStrip t={t} />

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3.5">
          <TextSizeGroup textSize={textSize} setTextSize={setTextSize} options={textOptions} label={t('a11y.textSize')} />

          <Divider className="hidden sm:block" />

          <ThemeToggle isDark={isDark} onToggle={() => setTheme(nextTheme)} label={themeLabel} switchLabel={t('a11y.themeSwitch')} />

          <Divider className="hidden sm:block" />

          <HelplineLink callOnLabel={t('util.callOn')} />

          <Divider className="hidden sm:block" />

          <LanguageGroup lang={lang} setLang={setLang} label={t('a11y.language')} unavailableLabel={t('a11y.langUnavailable')} />
        </div>
      </div>
    </nav>
  )
}
