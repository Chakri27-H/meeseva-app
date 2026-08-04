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

/**
 * Photograph for a life stage, shown in place of the lucide icon.
 *
 * Filenames match the category names in the catalogue. Keep the `&` literal:
 * encoding it as %26 makes the dev server miss the file and quietly serve the
 * SPA fallback instead. A stage with no entry here, or whose file is missing,
 * keeps its icon (see CategoryGlyph).
 */
export const CATEGORY_PHOTO: Record<string, string> = {
  A: '/images/Birth & early childhood.webp',
  B: '/images/Education & learning.webp',
  C: '/images/Employment & livelihood.webp',
  F: '/images/Land & revenue records.webp',
  H: '/images/Health & wellness.webp',
  K: '/images/Welfare & social security.webp',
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
    band: 'partial',
    title: 'Partially available',
    sub: 'Exists on a linked state portal, not yet a seamless MeeSeva service.',
    dotClass: 'bg-status-partial',
    chipClass: 'bg-status-partial-soft text-status-partial',
  },
  {
    band: 'new',
    title: 'New service proposed',
    sub: 'The gap items, no MeeSeva service today. The real opportunity.',
    dotClass: 'bg-status-new',
    chipClass: 'bg-status-new-soft text-status-new',
  },
  {
    band: 'central',
    title: 'Central Government service',
    sub: 'Delivered by Govt. of India, shown for a complete life picture.',
    dotClass: 'bg-status-central',
    chipClass: 'bg-status-central-soft text-status-central',
  },
]

export const CHIP_CLASS: Record<Band, string> = {
  available: 'bg-status-available-soft text-status-available',
  partial: 'bg-status-partial-soft text-status-partial',
  new: 'bg-status-new-soft text-status-new',
  central: 'bg-status-central-soft text-status-central',
}

/** Trim the verbose status string for compact chips. */
export function shortStatus(status: string) {
  return status.replace(' on MeeSeva', '').replace(' service', '')
}
