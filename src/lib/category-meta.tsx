import type { LucideIcon } from 'lucide-react'
import {
  Baby,
  GraduationCap,
  Briefcase,
  UsersRound,
  House,
  LandPlot,
  Tractor,
  HeartPulse,
  Car,
  IdCard,
  HandHeart,
  Wine,
  Drama,
  Scale,
  Feather,
} from 'lucide-react'
import type { Band } from './catalogue'

/** Maps each life-stage category id to a lucide icon. */
export const CATEGORY_ICON: Record<string, LucideIcon> = {
  A: Baby,
  B: GraduationCap,
  C: Briefcase,
  D: UsersRound,
  E: House,
  F: LandPlot,
  G: Tractor,
  H: HeartPulse,
  I: Car,
  J: IdCard,
  K: HandHeart,
  L: Wine,
  M: Drama,
  N: Scale,
  O: Feather,
}

/** Featured categories shown in the overlapping quick-access row. */
export const FEATURED: string[] = ['A', 'B', 'C', 'H', 'F', 'K']

/** Short two-line labels for the quick-access cards. */
export const SHORT_LABEL: Record<string, string> = {
  A: 'Birth & Childhood',
  B: 'Education & Learning',
  C: 'Jobs & Livelihood',
  H: 'Health & Wellness',
  F: 'Land & Property',
  K: 'Welfare & Support',
}

export type BandMeta = {
  band: Band
  title: string
  sub: string
  dotClass: string
  chipClass: string
}

/** Ordered status bands used in the category detail view. */
export const BANDS: BandMeta[] = [
  {
    band: 'available',
    title: 'Live on MeeSeva today',
    sub: 'Citizens can apply for these now.',
    dotClass: 'bg-status-available',
    chipClass: 'bg-status-available-soft text-status-available',
  },
  {
    band: 'soon',
    title: 'Coming soon',
    sub: 'Mapped and planned, not yet open for applications.',
    dotClass: 'bg-status-new',
    chipClass: 'bg-status-new-soft text-status-new',
  },
]

/* Every rendered item is "available" or "soon"; the other keys only exist to
   satisfy the wider Band union that the raw catalogue data still declares. */
export const CHIP_CLASS: Record<Band, string> = {
  available: 'bg-status-available-soft text-status-available',
  soon: 'bg-status-new-soft text-status-new',
  partial: 'bg-status-partial-soft text-status-partial',
  new: 'bg-status-new-soft text-status-new',
  central: 'bg-status-central-soft text-status-central',
}

/** Trim the verbose status string for compact chips. */
export function shortStatus(status: string) {
  return status.replace(' on MeeSeva', '').replace(' service', '')
}
