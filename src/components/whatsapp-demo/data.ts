import type { Chip, NewMsg, Nudge, ServiceDef } from './types'

/* ---- services -------------------------------------------------------- */

export const SERVICES: ServiceDef[] = [
  {
    id: 'birth',
    label: 'Birth Certificate',
    emoji: '👶',
    authority: 'Registrar (GHMC), Kukatpally Circle',
    file: 'Birth_Certificate_AaravKumar.pdf',
    rows: [
      ['Child’s name', 'Aarav Kumar'],
      ['Date of birth', '02 Mar 2026'],
      ['Place of birth', 'Govt. Maternity Hospital, Kukatpally'],
      ['Father', 'Ramesh Kumar'],
      ['Mother', 'Sita Kumar'],
      ['Address', 'H.No 3-42, Kukatpally, Hyderabad'],
    ],
  },
  {
    id: 'income',
    label: 'Income Certificate',
    emoji: '💼',
    authority: 'Tahsildar, Kukatpally Mandal',
    file: 'Income_Certificate_RameshKumar.pdf',
    rows: [
      ['Name', 'Ramesh Kumar'],
      ['Aadhaar', 'XXXX XXXX 4129'],
      ['Date of birth', '14 Aug 1988'],
      ['Address', 'H.No 3-42, Kukatpally, Hyderabad'],
      ['Annual income', '₹1,80,000'],
      ['Purpose', 'Scholarship application'],
    ],
  },
  {
    id: 'caste',
    label: 'Caste Certificate',
    emoji: '📋',
    authority: 'Tahsildar, Kukatpally Mandal',
    file: 'Caste_Certificate_RameshKumar.pdf',
    rows: [
      ['Name', 'Ramesh Kumar'],
      ['Aadhaar', 'XXXX XXXX 4129'],
      ['Community', 'BC-D'],
      ['Purpose', 'College admission'],
      ['Address', 'H.No 3-42, Kukatpally, Hyderabad'],
    ],
  },
  {
    id: 'llr',
    label: 'Learner’s Licence (LLR)',
    emoji: '🪪',
    authority: 'RTA, Khairatabad',
    file: 'LLR_Application_AaravKumar.pdf',
    rows: [
      ['Applicant', 'Aarav Kumar'],
      ['Date of birth', '14 Jul 2008'],
      ['Vehicle class', 'LMV (Car)'],
      ['Test centre', 'RTA Khairatabad'],
      ['Address', 'H.No 3-42, Kukatpally, Hyderabad'],
    ],
    doneText: 'Aarav’s LLR application is accepted, slot confirmation below 🚗',
  },
  {
    id: 'rti',
    label: 'RTI Request',
    emoji: '📨',
    authority: 'Public Information Officer, GHMC',
    file: 'RTI_Acknowledgement_48291.pdf',
    rows: [
      ['Applicant', 'Ramesh Kumar'],
      ['Department', 'GHMC'],
      ['Subject', 'Status of road repair works: Ward 42, Kukatpally'],
      ['Fee', '₹10'],
      ['Response due', 'Within 30 days'],
    ],
    doneText: 'Your RTI request is filed, response due within 30 days 📨',
  },
]

export function matchService(query: string): ServiceDef {
  const q = query.toLowerCase()
  if (q.includes('birth')) return SERVICES[0]
  if (q.includes('income')) return SERVICES[1]
  if (q.includes('caste') || q.includes('community')) return SERVICES[2]
  if (q.includes('licence') || q.includes('license') || q.includes('driving') || q.includes('llr'))
    return SERVICES[3]
  if (q.includes('rti') || q.includes('right to information')) return SERVICES[4]
  // anything else from the catalogue: run a generic flow under its own name
  return {
    id: 'custom',
    label: query,
    emoji: '📄',
    authority: 'the concerned department',
    file: 'MeeSeva_Approval_RameshKumar.pdf',
    rows: [
      ['Name', 'Ramesh Kumar'],
      ['Aadhaar', 'XXXX XXXX 4129'],
      ['Address', 'H.No 3-42, Kukatpally, Hyderabad'],
      ['Service', query],
    ],
  }
}

/* ---- bills ------------------------------------------------------------ */

export const BILLS = {
  elec: {
    label: '⚡ Electricity Bill',
    title: '⚡ Electricity Bill: TSSPDCL',
    amount: '₹1,240',
    receipt: 'TSSP-8842106',
    file: 'Receipt_TSSPDCL_June2026.pdf',
    rows: [
      ['Service no.', 'USC 100234'],
      ['Name', 'Ramesh Kumar'],
      ['Billing month', 'June 2026'],
      ['Units consumed', '212'],
      ['Due date', '24 Jul 2026'],
      ['Amount due', '₹1,240'],
    ] as [string, string][],
  },
  water: {
    label: '💧 Water Bill',
    title: '💧 Water Bill: HMWSSB',
    amount: '₹460',
    receipt: 'HMWS-3310427',
    file: 'Receipt_HMWSSB_June2026.pdf',
    rows: [
      ['CAN no.', '2201456'],
      ['Name', 'Ramesh Kumar'],
      ['Billing month', 'June 2026'],
      ['Due date', '28 Jul 2026'],
      ['Amount due', '₹460'],
    ] as [string, string][],
  },
}

/* ---- proactive life-event nudges -------------------------------------- */

/**
 * Pushed automatically whenever the chat goes idle (after the welcome menu or
 * a completed job), one at a time, and manually from the demo sidebar.
 */
export const NUDGES: Nudge[] = [
  {
    id: 'vaccine',
    tag: 'Health reminder',
    title: '👶 Vaccination due this week',
    text: 'Aarav’s 10-week vaccinations (DPT-2 & Rotavirus) are due this week. They are free at your nearest health centre: PHC Kukatpally.\n\nWould you like to book a slot?',
    toast: 'Reminder: Aarav’s 10-week vaccinations are due this week',
    buttons: [
      { label: '📅 Book a slot', act: 'vax:book' },
      { label: '⏰ Remind me later', act: 'vax:later' },
    ],
  },
  {
    id: 'bill',
    tag: 'Bill due',
    title: '⚡ Electricity bill due in 3 days',
    text: 'Your TSSPDCL bill of ₹1,240 for June is due on 24 Jul. Pay now on WhatsApp to avoid the late fee, takes under a minute.',
    toast: 'Your electricity bill of ₹1,240 is due on 24 Jul',
    buttons: [
      { label: '💳 Pay now', act: 'bill:elec' },
      { label: '⏰ Remind me later', act: 'nudge:later' },
    ],
  },
  {
    id: 'dl',
    tag: 'Life milestone',
    title: '🎂 Aarav turns 18 today!',
    text: 'He is now eligible to apply for a Learner’s Licence (LLR). MeeSeva can pre-fill his application from your family records, no forms needed.\n\nBook a test slot at RTA Khairatabad?',
    toast: 'Aarav turns 18, he can now apply for a Learner’s Licence',
    buttons: [
      { label: '🚗 Book LLR slot', act: 'dl2:book' },
      { label: 'Not now', act: 'dl2:later' },
    ],
  },
  {
    id: 'renew',
    tag: 'Renewal due',
    title: '📄 Income Certificate expiring soon',
    text: 'Your Income Certificate expires on 31 Jul. Aarav’s scholarship application needs a valid one: I can renew it from your existing records right now.',
    toast: 'Your Income Certificate expires on 31 Jul, renew in one tap',
    buttons: [
      { label: '🔄 Renew now', act: 'svc:income' },
      { label: 'Not now', act: 'nudge:later' },
    ],
  },
]

/** Chat is "idle" (safe to nudge) when the bot is showing a menu of chips. */
export const NUDGE_IDLE_MS = 7000
export const TOAST_MS = 4200

/* ---- menus ------------------------------------------------------------ */

export const MAIN_MENU: Chip[] = [
  { label: '📄 Get a Certificate', act: 'menu:cert' },
  { label: '💰 Pay a Bill', act: 'menu:bill' },
  { label: '🏠 Property Services', act: 'menu:prop' },
  { label: '🛕 Temple Darshan', act: 'darshan:menu' },
]

export const CERT_MENU: Chip[] = [
  ...SERVICES.map((s) => ({ label: `${s.emoji} ${s.label}`, act: `svc:${s.id}` })),
  { label: '⬅ Main menu', act: 'menu:main' },
]

export const BILL_MENU: Chip[] = [
  { label: '⚡ Electricity Bill', act: 'bill:elec' },
  { label: '💧 Water Bill', act: 'bill:water' },
  { label: '⬅ Main menu', act: 'menu:main' },
]

export const PROP_MENU: Chip[] = [
  { label: '🏠 Market Value', act: 'prop:mv' },
  { label: '🔖 e-Stamping', act: 'prop:stamp' },
  { label: '⬅ Main menu', act: 'menu:main' },
]

export const SIDEBAR: { heading: string; items: { emoji: string; label: string; act: string; tag?: string }[] }[] = [
  {
    heading: 'Certificates',
    items: [
      { emoji: '👶', label: 'Birth Certificate', act: 'svc:birth' },
      { emoji: '💼', label: 'Income Certificate', act: 'svc:income' },
      { emoji: '📋', label: 'Caste Certificate', act: 'svc:caste', tag: 'SC/ST/BC' },
      { emoji: '🪪', label: 'Driving Licence', act: 'svc:llr', tag: 'LLR' },
      { emoji: '📨', label: 'RTI Request', act: 'svc:rti' },
    ],
  },
  {
    heading: 'Bills & Payments',
    items: [
      { emoji: '⚡', label: 'Electricity Bill', act: 'bill:elec' },
      { emoji: '💧', label: 'Water Bill', act: 'bill:water' },
    ],
  },
  {
    heading: 'Property',
    items: [
      { emoji: '🏠', label: 'Market Value', act: 'prop:mv' },
      { emoji: '🔖', label: 'e-Stamping', act: 'prop:stamp' },
    ],
  },
  {
    heading: 'Other',
    items: [{ emoji: '🛕', label: 'Yadadri Darshan', act: 'darshan:menu' }],
  },
  {
    heading: 'Life-event nudges · auto',
    items: [
      { emoji: '👶', label: 'Vaccine due', act: 'nudge:vaccine' },
      { emoji: '⚡', label: 'Bill due reminder', act: 'nudge:bill' },
      { emoji: '🎂', label: 'Turning 18 → DL', act: 'nudge:dl' },
      { emoji: '📄', label: 'Certificate expiring', act: 'nudge:renew' },
    ],
  },
]

/* ---- confetti --------------------------------------------------------- */

export const CONFETTI = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 61) % 100,
  delay: (i % 7) * 0.35,
  dur: 2.4 + (i % 5) * 0.45,
  color: ['#fbbf24', '#f87171', '#60a5fa', '#4ade80', '#e879f9', '#fb923c', '#a4f4e7'][i % 7],
  w: i % 3 === 0 ? 7 : 5,
  h: i % 2 === 0 ? 12 : 8,
}))

export const timeNow = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

export const FOLLOW_UP: NewMsg = {
  kind: 'bot',
  text: 'Is there anything else I can help you with today? 😊',
  chips: MAIN_MENU,
}

export const TYPING_MS = 850
export const CHAIN_MS = 380
