import { Globe } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { Segment } from './segment'

const LANG_LABEL: Record<Lang, string> = { en: 'English', te: 'తెలుగు' }
const LANG_SHORT: Record<Lang, string> = { en: 'EN', te: 'TE' }

export function LanguageGroup({
  lang,
  setLang,
  label,
  unavailableLabel,
}: {
  lang: Lang
  setLang: (l: Lang) => void
  label: string
  unavailableLabel: string
}) {
  return (
    <div className="flex shrink-0 items-center gap-0.5 sm:gap-1" role="group" aria-label={label}>
      <Globe aria-hidden="true" className="mr-0.5 hidden h-3.5 w-3.5 shrink-0 text-white/60 sm:block" />
      {(['en', 'te'] as const).map((l) => (
        <Segment
          key={l}
          active={lang === l}
          label={
            <>
              <span className="sm:hidden">{LANG_SHORT[l]}</span>
              <span className="hidden sm:inline">{LANG_LABEL[l]}</span>
            </>
          }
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
        title={unavailableLabel}
        className="hidden h-7 min-w-[28px] cursor-not-allowed items-center justify-center whitespace-nowrap rounded px-2 font-medium leading-none text-white/35 min-[480px]:inline-flex sm:px-2.5"
      >
        اردو
      </span>
    </div>
  )
}
