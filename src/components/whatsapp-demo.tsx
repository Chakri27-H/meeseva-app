import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { HappeningMascot } from './happening-mascot'
import {
  ArrowDownToLine,
  ArrowLeft,
  BadgeCheck,
  BatteryFull,
  CheckCheck,
  FileText,
  MoreVertical,
  Phone,
  RotateCcw,
  SendHorizontal,
  Signal,
  Smile,
  Video,
  Wifi,
} from 'lucide-react'

/* ---------------------------------------------------------------------------
 * A conversational MeeSeva assistant on WhatsApp, not a fixed script.
 * The user can tap chips, tap interactive buttons, or type free text
 * ("I want my birth certificate", "pay bill") and the bot routes by intent.
 * ------------------------------------------------------------------------- */

type Chip = { label: string; act: string }

type Msg = {
  id: number
  kind: 'notice' | 'pill' | 'bot' | 'card' | 'pdf' | 'user' | 'celebration' | 'nudge'
  text?: string
  time?: string
  title?: string
  rows?: [string, string][]
  footer?: string
  buttons?: Chip[]
  chips?: Chip[]
  filename?: string
  meta?: string
  caption?: string
}

type NewMsg = Omit<Msg, 'id' | 'time'> & { time?: string }

type ServiceDef = {
  id: string
  label: string
  emoji: string
  authority: string
  file: string
  rows: [string, string][]
  doneText?: string
}

/* ---- services -------------------------------------------------------- */

const SERVICES: ServiceDef[] = [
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

function matchService(query: string): ServiceDef {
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

const BILLS = {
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

type Nudge = {
  id: string
  tag: string
  title: string
  text: string
  toast: string
  buttons: Chip[]
}

/**
 * Pushed automatically whenever the chat goes idle (after the welcome menu or
 * a completed job), one at a time, and manually from the demo sidebar.
 */
const NUDGES: Nudge[] = [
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
const NUDGE_IDLE_MS = 7000
const TOAST_MS = 4200

/* ---- menus ------------------------------------------------------------ */

const MAIN_MENU: Chip[] = [
  { label: '📄 Get a Certificate', act: 'menu:cert' },
  { label: '💰 Pay a Bill', act: 'menu:bill' },
  { label: '🏠 Property Services', act: 'menu:prop' },
  { label: '🛕 Temple Darshan', act: 'darshan:menu' },
]

const CERT_MENU: Chip[] = [
  ...SERVICES.map((s) => ({ label: `${s.emoji} ${s.label}`, act: `svc:${s.id}` })),
  { label: '⬅ Main menu', act: 'menu:main' },
]

const BILL_MENU: Chip[] = [
  { label: '⚡ Electricity Bill', act: 'bill:elec' },
  { label: '💧 Water Bill', act: 'bill:water' },
  { label: '⬅ Main menu', act: 'menu:main' },
]

const PROP_MENU: Chip[] = [
  { label: '🏠 Market Value', act: 'prop:mv' },
  { label: '🔖 e-Stamping', act: 'prop:stamp' },
  { label: '⬅ Main menu', act: 'menu:main' },
]

const SIDEBAR: { heading: string; items: { emoji: string; label: string; act: string; tag?: string }[] }[] = [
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

const CONFETTI = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 61) % 100,
  delay: (i % 7) * 0.35,
  dur: 2.4 + (i % 5) * 0.45,
  color: ['#fbbf24', '#f87171', '#60a5fa', '#4ade80', '#e879f9', '#fb923c', '#a4f4e7'][i % 7],
  w: i % 3 === 0 ? 7 : 5,
  h: i % 2 === 0 ? 12 : 8,
}))

const timeNow = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

const FOLLOW_UP: NewMsg = {
  kind: 'bot',
  text: 'Is there anything else I can help you with today? 😊',
  chips: MAIN_MENU,
}

const TYPING_MS = 850
const CHAIN_MS = 380

/* ======================================================================== */

export function WhatsAppDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [typing, setTyping] = useState(false)
  const [draft, setDraft] = useState('')
  const [toast, setToast] = useState<string | null>(null)

  const idRef = useRef(0)
  const runRef = useRef(0)
  const timerRef = useRef<number | undefined>(undefined)
  const nudgeTimerRef = useRef<number | undefined>(undefined)
  const toastTimerRef = useRef<number | undefined>(undefined)
  const shownNudgesRef = useRef<Set<string>>(new Set())
  const scrollRef = useRef<HTMLDivElement>(null)
  const flowRef = useRef<{
    svc?: ServiceDef
    rows?: [string, string][]
    awaiting?: 'approval' | 'field' | 'value'
    field?: string
  }>({})

  const [params] = useSearchParams()
  const serviceParam = params.get('service')

  /* ---- engine: append a sequence of messages with typing pauses ---- */
  const send = (items: NewMsg[]) => {
    runRef.current += 1
    const run = runRef.current
    window.clearTimeout(timerRef.current)

    const step = (i: number) => {
      if (runRef.current !== run || i >= items.length) return
      const m = items[i]
      // nudges land instantly like push notifications, no typing indicator
      const isBot = m.kind !== 'user' && m.kind !== 'pill' && m.kind !== 'notice' && m.kind !== 'nudge'
      const commit = () => {
        if (runRef.current !== run) return
        setTyping(false)
        setMsgs((prev) => [...prev, { ...m, id: ++idRef.current, time: m.time ?? timeNow() }])
        timerRef.current = window.setTimeout(() => step(i + 1), isBot ? CHAIN_MS : 200)
      }
      if (isBot) {
        setTyping(true)
        timerRef.current = window.setTimeout(commit, TYPING_MS)
      } else {
        commit()
      }
    }
    step(0)
  }

  /* ---- proactive nudges ---- */

  const pushNudge = (n: Nudge) => {
    window.clearTimeout(nudgeTimerRef.current)
    shownNudgesRef.current.add(n.id)

    // phone-top push-notification banner
    window.clearTimeout(toastTimerRef.current)
    setToast(n.toast)
    toastTimerRef.current = window.setTimeout(() => setToast(null), TOAST_MS)

    send([{ kind: 'nudge', meta: n.tag, title: n.title, text: n.text, buttons: n.buttons }])
  }

  // Whenever the chat sits idle on a menu (welcome or "anything else?"),
  // deliver the next unseen life-event nudge after a short pause.
  useEffect(() => {
    window.clearTimeout(nudgeTimerRef.current)
    if (typing || !msgs.length) return
    const last = msgs[msgs.length - 1]
    const idle = last.kind === 'bot' && !!last.chips && !flowRef.current.awaiting
    if (!idle) return
    const next = NUDGES.find((n) => !shownNudgesRef.current.has(n.id))
    if (!next) return
    const run = runRef.current
    nudgeTimerRef.current = window.setTimeout(() => {
      if (runRef.current === run && !flowRef.current.awaiting) pushNudge(next)
    }, NUDGE_IDLE_MS)
    return () => window.clearTimeout(nudgeTimerRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [msgs, typing])

  /* ---- flow builders ---- */

  const cardFor = (svc: ServiceDef, rows?: [string, string][]): NewMsg => ({
    kind: 'card',
    title: `${svc.emoji} Application details, ${svc.label}`,
    rows: rows ?? svc.rows,
    footer: 'Please confirm these details to submit your application.',
    buttons: [
      { label: '✅ Approve', act: 'approve:x' },
      { label: '✏️ Request changes', act: 'request:x' },
    ],
  })

  const startService = (svc: ServiceDef, userLabel: string | null, viaPortal = false): NewMsg[] => {
    flowRef.current = { svc, rows: [...svc.rows], awaiting: 'approval' }
    const items: NewMsg[] = []
    if (userLabel) items.push({ kind: 'user', text: userLabel })
    items.push(
      viaPortal
        ? {
            kind: 'bot',
            text: `We received your application for a ${svc.label} from the MeeSeva portal. Your records were pulled securely with your consent, no forms needed. 🎯`,
          }
        : {
            kind: 'bot',
            text: `Great choice! I have pre-filled your ${svc.label} application from your MeeSeva records, no forms, no re-typing. 🎯`,
          },
      cardFor(svc),
    )
    return items
  }

  const approveFlow = (): NewMsg[] => {
    const f = flowRef.current
    const svc = f.svc!
    flowRef.current = {}
    return [
      { kind: 'user', text: '✅ Approve' },
      {
        kind: 'celebration',
        title: 'Application Submitted!',
        text: svc.doneText ?? `Your ${svc.label} is approved & digitally signed ✅`,
      },
      {
        kind: 'pdf',
        filename: svc.file,
        meta: '1 page · PDF · 128 KB',
        caption: `Digitally signed by the ${svc.authority} · Valid across Telangana · Saved to your DigiLocker`,
      },
      FOLLOW_UP,
    ]
  }

  const requestChanges = (): NewMsg[] => {
    const f = flowRef.current
    f.awaiting = 'field'
    return [
      { kind: 'user', text: '✏️ Request changes' },
      {
        kind: 'bot',
        text: 'No problem! Which detail would you like to update?',
        chips: (f.rows ?? []).map(([k]) => ({ label: k, act: `field:${k}` })),
      },
    ]
  }

  const askFieldValue = (field: string): NewMsg[] => {
    const f = flowRef.current
    f.awaiting = 'value'
    f.field = field
    return [
      { kind: 'user', text: field },
      {
        kind: 'bot',
        text: `Sure, please type the new ${field.toLowerCase()} in the message box below 👇`,
      },
    ]
  }

  const applyFieldValue = (value: string): NewMsg[] => {
    const f = flowRef.current
    const svc = f.svc!
    f.rows = (f.rows ?? []).map(([k, v]) => (k === f.field ? [k, value] : [k, v])) as [string, string][]
    f.awaiting = 'approval'
    const field = f.field
    f.field = undefined
    return [
      { kind: 'user', text: value },
      { kind: 'bot', text: `Done ✅ I have updated the ${field?.toLowerCase()}. Here are your revised details:` },
      cardFor(svc, f.rows),
    ]
  }

  const billFlow = (key: 'elec' | 'water', userLabel: string | null): NewMsg[] => {
    const b = BILLS[key]
    flowRef.current = {}
    const items: NewMsg[] = []
    if (userLabel) items.push({ kind: 'user', text: userLabel })
    items.push({
      kind: 'card',
      title: b.title,
      rows: b.rows,
      buttons: [{ label: `💳 Pay ${b.amount} via UPI`, act: `paybill:${key}` }],
    })
    return items
  }

  const darshanFlow = (userLabel: string | null): NewMsg[] => {
    flowRef.current = {}
    const items: NewMsg[] = []
    if (userLabel) items.push({ kind: 'user', text: userLabel })
    items.push({
      kind: 'bot',
      text: 'Yadadri Sri Lakshmi Narasimha Swamy Temple 🛕\n\nAvailable darshan slots this weekend, tap one to book (₹150 per person):',
      chips: [
        { label: 'Sat, 8:00 AM', act: 'dslot:Sat, 8:00 AM' },
        { label: 'Sat, 11:30 AM', act: 'dslot:Sat, 11:30 AM' },
        { label: 'Sun, 6:30 AM', act: 'dslot:Sun, 6:30 AM' },
      ],
    })
    return items
  }

  const welcome = (withMenu = true): NewMsg[] => [
    {
      kind: 'notice',
      text: '🔒 Messages and calls are end-to-end encrypted. Only people in this chat can read or listen to them.',
    },
    { kind: 'pill', text: 'Today' },
    {
      kind: 'bot',
      text: '👋 Namaste! Welcome to MeeSeva, your single window to all Government of Telangana services.\n\nWhat can I help you with today?',
      chips: withMenu ? MAIN_MENU : undefined,
    },
  ]

  /* ---- action dispatcher (chips, buttons, sidebar) ---- */

  const handleAction = (act: string, label: string) => {
    // note: no typing guard, a new action interrupts any in-flight sequence
    // (send() cancels the previous run), so sidebar jumps always respond.
    const sep = act.indexOf(':')
    const ns = act.slice(0, sep)
    const arg = act.slice(sep + 1)

    switch (ns) {
      case 'menu':
        if (arg === 'main')
          send([
            { kind: 'user', text: label },
            { kind: 'bot', text: 'What can I help you with today?', chips: MAIN_MENU },
          ])
        if (arg === 'cert')
          send([
            { kind: 'user', text: label },
            {
              kind: 'bot',
              text: 'Which certificate do you need?\n\nI’ll guide you step by step, takes less than 3 minutes ⏱',
              chips: CERT_MENU,
            },
          ])
        if (arg === 'bill')
          send([
            { kind: 'user', text: label },
            { kind: 'bot', text: 'Which bill would you like to pay?', chips: BILL_MENU },
          ])
        if (arg === 'prop')
          send([
            { kind: 'user', text: label },
            { kind: 'bot', text: 'Which property service do you need?', chips: PROP_MENU },
          ])
        break

      case 'svc': {
        const svc = SERVICES.find((s) => s.id === arg)
        if (svc) send(startService(svc, label))
        break
      }

      case 'approve':
        if (flowRef.current.svc) send(approveFlow())
        break

      case 'request':
        if (flowRef.current.svc) send(requestChanges())
        break

      case 'field':
        send(askFieldValue(arg))
        break

      case 'bill':
        send(billFlow(arg as 'elec' | 'water', label))
        break

      case 'paybill': {
        const b = BILLS[arg as 'elec' | 'water']
        send([
          { kind: 'user', text: `💳 Paid ${b.amount} via UPI` },
          {
            kind: 'celebration',
            title: 'Payment Successful!',
            text: `Your ${b.amount} bill payment is confirmed, receipt below 🧾`,
          },
          {
            kind: 'pdf',
            filename: b.file,
            meta: '1 page · PDF · 42 KB',
            caption: `Receipt no. ${b.receipt} · Paid via UPI · Saved to your DigiLocker`,
          },
          FOLLOW_UP,
        ])
        break
      }

      case 'prop':
        if (arg === 'mv')
          send([
            { kind: 'user', text: label },
            {
              kind: 'bot',
              text: 'Market value: Kukatpally, Hyderabad 🏠\n\n📍 Residential: ₹4,800 / sq.ft\n📍 Commercial: ₹7,950 / sq.ft\n📍 Open plots: ₹38,000 / sq.yd\n\nSource: Registration & Stamps Department, Govt. of Telangana.',
            },
            FOLLOW_UP,
          ])
        if (arg === 'stamp')
          send([
            { kind: 'user', text: label },
            {
              kind: 'bot',
              text: 'e-Stamping 🔖\n\nExample: Sale deed of ₹50,00,000:\n• Stamp duty (4%): ₹2,00,000\n• Registration (0.5%): ₹25,000\n• Transfer duty (1.5%): ₹75,000\n\ne-Stamps for any denomination are available at all MeeSeva centres and online.',
            },
            FOLLOW_UP,
          ])
        break

      case 'darshan':
        send(darshanFlow(label))
        break

      case 'dslot':
        send([
          { kind: 'user', text: arg },
          {
            kind: 'celebration',
            title: 'Darshan Booked!',
            text: 'Your Yadadri darshan tickets are confirmed, have a blessed darshan 🙏',
          },
          {
            kind: 'pdf',
            filename: 'Yadadri_Darshan_Ticket.pdf',
            meta: '1 page · PDF · 64 KB',
            caption: `🎟 2 persons · ₹300 · ${arg} · Show this ticket at the queue complex`,
          },
          FOLLOW_UP,
        ])
        break

      case 'life':
        // legacy act ids (free-text routing) → same nudges
        pushNudge(NUDGES.find((n) => n.id === (arg === 'dl' ? 'dl' : 'vaccine'))!)
        break

      case 'nudge': {
        if (arg === 'later') {
          send([
            { kind: 'user', text: '⏰ Remind me later' },
            { kind: 'bot', text: 'No problem: I will remind you again closer to the date 👍' },
            FOLLOW_UP,
          ])
        } else {
          const n = NUDGES.find((x) => x.id === arg)
          if (n) pushNudge(n)
        }
        break
      }

      case 'vax':
        if (arg === 'book')
          send([
            { kind: 'user', text: '📅 Book a slot' },
            {
              kind: 'bot',
              text: 'Available slots at PHC Kukatpally this week, tap one to confirm:',
              chips: [
                { label: 'Tue, 10:30 AM', act: 'vslot:Tue, 10:30 AM' },
                { label: 'Wed, 4:00 PM', act: 'vslot:Wed, 4:00 PM' },
                { label: 'Sat, 11:00 AM', act: 'vslot:Sat, 11:00 AM' },
              ],
            },
          ])
        else
          send([
            { kind: 'user', text: '⏰ Remind me later' },
            { kind: 'bot', text: 'No problem: I will remind you again tomorrow 👍' },
            FOLLOW_UP,
          ])
        break

      case 'vslot':
        send([
          { kind: 'user', text: arg },
          {
            kind: 'celebration',
            title: 'Slot Booked!',
            text: 'Aarav’s vaccination slot is confirmed, we’ll remind you a day before 👶',
          },
          {
            kind: 'pdf',
            filename: 'Vaccination_Slip_AaravKumar.pdf',
            meta: '1 page · PDF · 38 KB',
            caption: `👶 DPT-2 & Rotavirus · 🏥 PHC Kukatpally · ${arg} · Show this slip at the counter`,
          },
          FOLLOW_UP,
        ])
        break

      case 'dl2':
        if (arg === 'book')
          send([
            { kind: 'user', text: '🚗 Book LLR slot' },
            {
              kind: 'bot',
              text: 'Available LLR test slots at RTA Khairatabad, tap one to confirm:',
              chips: [
                { label: 'Mon, 9:00 AM', act: 'dlslot:Mon, 9:00 AM' },
                { label: 'Thu, 2:30 PM', act: 'dlslot:Thu, 2:30 PM' },
                { label: 'Fri, 11:30 AM', act: 'dlslot:Fri, 11:30 AM' },
              ],
            },
          ])
        else
          send([
            { kind: 'user', text: 'Not now' },
            { kind: 'bot', text: 'Alright! You can book anytime by typing “driving licence” here 👍' },
            FOLLOW_UP,
          ])
        break

      case 'dlslot':
        send([
          { kind: 'user', text: arg },
          {
            kind: 'celebration',
            title: 'Slot Booked!',
            text: 'Aarav’s LLR test slot is confirmed, all the best! 🚗',
          },
          {
            kind: 'pdf',
            filename: 'LLR_Slot_Confirmation_RTA.pdf',
            meta: '1 page · PDF · 40 KB',
            caption: `🎫 Token RTA-KHB-0917 · ${arg} · Application pre-filled · Carry original Aadhaar`,
          },
          FOLLOW_UP,
        ])
        break
    }
  }

  /* ---- free-text intent routing ---- */

  const routeText = (text: string) => {
    const f = flowRef.current
    const q = text.toLowerCase()
    const user: NewMsg = { kind: 'user', text }

    // mid-flow: typing the new value for a field being changed
    if (f.awaiting === 'value' && f.field && f.svc) {
      send(applyFieldValue(text))
      return
    }
    // mid-flow: "approve" / "change" typed instead of tapped
    if (f.awaiting === 'approval' && f.svc) {
      if (/\b(approve|yes|confirm|ok|okay|correct)\b/.test(q)) {
        send(approveFlow())
        return
      }
      if (/\b(change|edit|update|wrong|incorrect)\b/.test(q)) {
        send(requestChanges())
        return
      }
    }

    if (/\b(hi|hii+|hello|hey|namaste|namaskaram)\b/.test(q)) {
      send([user, { kind: 'bot', text: '👋 Namaste! What can I help you with today?', chips: MAIN_MENU }])
      return
    }
    if (/thank/.test(q)) {
      send([user, { kind: 'bot', text: 'You’re most welcome 🙏 Happy to serve you.', chips: MAIN_MENU }])
      return
    }
    if (/birth/.test(q)) return send(startService(SERVICES[0], text))
    if (/income/.test(q)) return send(startService(SERVICES[1], text))
    if (/caste|community/.test(q)) return send(startService(SERVICES[2], text))
    if (/licen[cs]e|driving|llr/.test(q)) return send(startService(SERVICES[3], text))
    if (/\brti\b|right to information/.test(q)) return send(startService(SERVICES[4], text))
    if (/electric|power|current bill/.test(q)) return send(billFlow('elec', text))
    if (/water/.test(q)) return send(billFlow('water', text))
    if (/\b(bill|pay|payment)\b/.test(q)) {
      send([user, { kind: 'bot', text: 'Sure! Which bill would you like to pay?', chips: BILL_MENU }])
      return
    }
    if (/certificate|certified/.test(q)) {
      send([
        user,
        {
          kind: 'bot',
          text: 'Which certificate do you need?\n\nI’ll guide you step by step, takes less than 3 minutes ⏱',
          chips: CERT_MENU,
        },
      ])
      return
    }
    if (/market|land value|property value/.test(q)) return handleAction('prop:mv', text)
    if (/stamp/.test(q)) return handleAction('prop:stamp', text)
    if (/property/.test(q)) {
      send([user, { kind: 'bot', text: 'Which property service do you need?', chips: PROP_MENU }])
      return
    }
    if (/temple|darshan|yadadri/.test(q)) return send(darshanFlow(text))
    if (/vaccin/.test(q)) {
      send([user])
      handleAction('life:vaccine', text)
      return
    }

    // fallback
    send([
      user,
      {
        kind: 'bot',
        text: 'I didn’t quite get that 🤔 I can help you with certificates, bill payments, property services and temple darshan.\n\nTap an option below, or try typing something like “I want my birth certificate” or “pay electricity bill”.',
        chips: MAIN_MENU,
      },
    ])
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text || typing) return
    setDraft('')
    routeText(text)
  }

  /* ---- lifecycle ---- */

  const restart = () => {
    runRef.current += 1
    window.clearTimeout(timerRef.current)
    window.clearTimeout(nudgeTimerRef.current)
    window.clearTimeout(toastTimerRef.current)
    setToast(null)
    shownNudgesRef.current.clear()
    setTyping(false)
    setMsgs([])
    flowRef.current = {}
    if (serviceParam) {
      const svc = matchService(serviceParam)
      send([...welcome(false), ...startService(svc, null, true)])
    } else {
      send(welcome())
    }
  }

  useEffect(() => {
    restart()
    return () => {
      runRef.current += 1
      window.clearTimeout(timerRef.current)
      window.clearTimeout(nudgeTimerRef.current)
      window.clearTimeout(toastTimerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceParam])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  // A nudge must not deactivate the menu it interrupts: everything from the
  // last non-nudge message onward stays interactive (menu + nudges after it).
  let activeFromId = -1
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (msgs[i].kind !== 'nudge') {
      activeFromId = msgs[i].id
      break
    }
  }

  return (
    <div className="min-h-[calc(100dvh-var(--a11y-bar-h))] bg-[#0b141a] bg-[radial-gradient(ellipse_at_top,rgba(1,97,59,0.35),transparent_60%)] text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-6 sm:py-10 lg:flex-row lg:items-start lg:justify-center">
        {/* ---- phone frame ---- */}
        <div className="flex w-full max-w-[420px] shrink-0 flex-col">
          <div className="mb-3 flex items-center justify-between px-1">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to MeeSeva portal
            </a>
            <span className="text-[12.5px] font-semibold text-white/80">MeeSeva on WhatsApp</span>
          </div>

          <div className="relative flex h-[min(92vh,1020px)] min-h-[640px] flex-col overflow-hidden rounded-[2.2rem] border-[6px] border-[#1f2c34] bg-[#efeae2] shadow-[0_40px_90px_rgba(0,0,0,0.55)] sm:border-[9px]">
            {/* push-notification banner for proactive nudges */}
            {toast && (
              <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center gap-2.5 rounded-2xl bg-[#1f2c34]/95 px-3 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur [animation:meeseva-toast_0.35s_ease]">
                <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1">
                  <img src="/images/Mee seva favicon.png" alt="" width={28} height={28} className="h-full w-auto" />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="flex items-baseline gap-1.5 text-[12px] font-semibold text-white">
                    MeeSeva <span className="text-[10.5px] font-normal text-white/50">· WhatsApp · now</span>
                  </span>
                  <span className="block truncate text-[12px] text-white/80">{toast}</span>
                </span>
              </div>
            )}

            {/* status bar + chat header */}
            <div className="shrink-0 bg-[#008069] text-white">
              <div className="flex items-center justify-between px-4 pt-2 pb-0.5 text-[11px] font-semibold">
                <span>{timeNow()}</span>
                <span className="flex items-center gap-1.5">
                  <Signal className="h-3 w-3" />
                  <Wifi className="h-3 w-3" />
                  <BatteryFull className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="flex items-center gap-2.5 px-2.5 py-2">
                <ArrowLeft className="h-5 w-5 shrink-0 opacity-90" />
                <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1">
                  <img src="/images/Mee seva favicon.png" alt="MeeSeva" width={36} height={36} className="h-full w-auto" />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="flex items-center gap-1 text-[15.5px] font-semibold">
                    MeeSeva
                    <BadgeCheck className="h-4 w-4 shrink-0 fill-[#0096f6] text-white" aria-label="Verified" />
                  </span>
                  <span className="block truncate text-[11.5px] text-white/80">Government of Telangana · Official</span>
                </span>
                <button
                  type="button"
                  onClick={restart}
                  className="flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11.5px] font-semibold transition-colors hover:bg-white/25"
                >
                  <RotateCcw className="h-3 w-3" /> Restart
                </button>
                <Video className="hidden h-5 w-5 shrink-0 opacity-90 min-[400px]:block" />
                <Phone className="hidden h-[18px] w-[18px] shrink-0 opacity-90 min-[400px]:block" />
                <MoreVertical className="h-5 w-5 shrink-0 opacity-90" />
              </div>
            </div>

            {/* chat scroll area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-3 py-3 [background-image:radial-gradient(rgba(1,97,59,0.055)_1.5px,transparent_1.5px)] [background-size:22px_22px]"
            >
              <div className="flex flex-col gap-1.5">
                {msgs.map((m) => (
                  <Message key={m.id} msg={m} active={m.id >= activeFromId && !typing} onAct={handleAction} />
                ))}

                {typing && (
                  <div className="w-fit rounded-lg rounded-tl-none bg-white px-4 py-3 shadow-sm">
                    <span className="flex gap-1">
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="h-1.5 w-1.5 rounded-full bg-[#8696a0]"
                          style={{ animation: `meeseva-typing 1.1s ${d * 0.15}s infinite` }}
                        />
                      ))}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* functional input bar */}
            <form onSubmit={onSubmit} className="flex shrink-0 items-center gap-2 px-2.5 pb-3 pt-1.5">
              <div className="flex h-11 flex-1 items-center gap-2.5 rounded-full bg-white px-3.5 shadow-sm">
                <Smile className="h-5 w-5 shrink-0 text-[#8696a0]" />
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a message…"
                  aria-label="Type a message"
                  className="h-full min-w-0 flex-1 bg-transparent text-[14.5px] text-[#111b21] outline-none placeholder:text-[#8696a0]"
                />
              </div>
              <button
                type="submit"
                disabled={typing || !draft.trim()}
                aria-label="Send message"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#008069] text-white shadow-sm transition-opacity disabled:opacity-60"
              >
                <SendHorizontal className="h-5 w-5" />
              </button>
            </form>
          </div>

        </div>

        {/* ---- service shortcuts sidebar ---- */}
        <aside className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:sticky lg:top-8 lg:w-[300px]">
          <h2 className="text-[15px] font-extrabold tracking-wide uppercase">Services</h2>
          <p className="mt-0.5 mb-4 text-[12px] text-white/55">
            Jump to any service, or just type in the chat. Life-event nudges also arrive on their own
            whenever the chat is idle.
          </p>

          <div className="flex flex-col gap-4">
            {SIDEBAR.map((group) => (
              <div key={group.heading}>
                <h3 className="mb-1.5 text-[10.5px] font-bold tracking-[0.12em] text-white/45 uppercase">
                  {group.heading}
                </h3>
                <div className="flex flex-col gap-1.5">
                  {group.items.map((item) => (
                    <button
                      key={item.act}
                      type="button"
                      onClick={() => handleAction(item.act, `${item.emoji} ${item.label}`)}
                      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left text-[13px] font-medium transition-colors hover:border-white/25 hover:bg-white/10"
                    >
                      <span className="text-[15px]">{item.emoji}</span>
                      <span className="flex-1">{item.label}</span>
                      {item.tag && <span className="text-[10px] font-semibold text-white/40">{item.tag}</span>}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-col items-center gap-1.5 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-white/40">
            <span className="flex items-center gap-2.5">
              <HappeningMascot className="h-7 w-7" />
              <span>
                Handcrafted by <span className="font-medium text-white/70">Happening</span>
              </span>
            </span>
            <span>for MeeSeva · Govt of Telangana</span>
          </div>
        </aside>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------------------
 * Message renderers
 * ------------------------------------------------------------------------- */

function Message({
  msg,
  active,
  onAct,
}: {
  msg: Msg
  active: boolean
  onAct: (act: string, label: string) => void
}) {
  if (msg.kind === 'notice') {
    return (
      <p className="mx-auto my-1 max-w-[85%] rounded-lg bg-[#fdf3c6] px-3 py-1.5 text-center text-[11.5px] leading-snug text-[#54656f] shadow-sm">
        {msg.text}
      </p>
    )
  }

  if (msg.kind === 'pill') {
    return (
      <p className="mx-auto my-1.5 rounded-lg bg-white/95 px-3 py-1 text-center text-[11.5px] font-medium text-[#54656f] uppercase shadow-sm">
        {msg.text}
      </p>
    )
  }

  if (msg.kind === 'user') {
    return (
      <div className="ml-auto w-fit max-w-[80%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-1.5 shadow-sm">
        <p className="text-[14px] leading-snug whitespace-pre-line text-[#111b21]">{msg.text}</p>
        <p className="mt-0.5 flex items-center justify-end gap-1 text-[10.5px] text-[#667781]">
          {msg.time} <CheckCheck className="h-3.5 w-3.5 text-[#53bdeb]" />
        </p>
      </div>
    )
  }

  if (msg.kind === 'celebration') {
    return (
      <div className="relative w-fit min-w-[270px] max-w-[85%] overflow-hidden rounded-lg rounded-tl-none bg-white px-6 py-9 text-center shadow-sm">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="absolute top-0 rounded-[2px]"
            style={{
              left: `${c.left}%`,
              width: c.w,
              height: c.h,
              backgroundColor: c.color,
              transform: `rotate(${(i * 47) % 360}deg)`,
              animation: `meeseva-confetti ${c.dur}s ${c.delay}s linear infinite`,
            }}
          />
        ))}
        <div className="relative text-[40px] leading-none">🎉</div>
        <p className="relative mt-3 font-heading text-[22px] font-extrabold tracking-tight text-[#37474f]">
          {msg.title}
        </p>
        <p className="relative mt-1 text-[13px] leading-snug text-[#667781]">{msg.text}</p>
        <p className="relative mt-2 text-right text-[10.5px] text-[#8696a0]">{msg.time}</p>
      </div>
    )
  }

  if (msg.kind === 'nudge') {
    return (
      <div className="w-fit max-w-[85%] overflow-hidden rounded-lg rounded-tl-none bg-white shadow-sm ring-1 ring-amber-300/80">
        <p className="flex items-center gap-1.5 border-b border-amber-100 bg-amber-50 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-amber-700">
          🔔 {msg.meta ?? 'Reminder'} · MeeSeva
        </p>
        <div className="px-3 py-2">
          <p className="text-[14px] font-bold text-[#111b21]">{msg.title}</p>
          <p className="mt-1 whitespace-pre-line text-[14px] leading-snug text-[#111b21]">{msg.text}</p>
          <p className="mt-1 text-right text-[10.5px] text-[#667781]">{msg.time}</p>
        </div>
        {msg.buttons && (
          <div className="border-t border-[#e9edef]">
            {msg.buttons.map((b) => (
              <button
                key={b.act}
                type="button"
                disabled={!active}
                onClick={() => onAct(b.act, b.label)}
                className="block w-full border-b border-[#e9edef] py-2.5 text-center text-[13.5px] font-medium text-[#00a5f4] transition-colors last:border-0 enabled:hover:bg-[#f5f6f6] disabled:opacity-45"
              >
                {b.label}
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }

  /* bot / card / pdf, incoming bubble */
  return (
    <div className="w-fit max-w-[85%] overflow-hidden rounded-lg rounded-tl-none bg-white shadow-sm">
      <div className="px-3 py-2">
        {msg.kind === 'card' && (
          <>
            <p className="mb-1.5 text-[13.5px] font-bold text-[#111b21]">{msg.title}</p>
            <div className="mb-1.5 overflow-hidden rounded-md border border-[#e9edef]">
              {msg.rows?.map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-3 border-b border-[#e9edef] px-2.5 py-1.5 text-[12.5px] last:border-0"
                >
                  <span className="shrink-0 text-[#667781]">{k}</span>
                  <span className="text-right font-semibold text-[#111b21]">{v}</span>
                </div>
              ))}
            </div>
            {msg.footer && <p className="text-[12.5px] text-[#667781]">{msg.footer}</p>}
          </>
        )}

        {msg.kind === 'pdf' && (
          <>
            <div className="flex items-center gap-2.5 rounded-md bg-[#f5f6f6] p-2.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#f15b4a] text-white">
                <FileText className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-semibold text-[#111b21]">{msg.filename}</span>
                <span className="block text-[11.5px] text-[#667781]">{msg.meta}</span>
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#d1d7db] text-[#54656f]">
                <ArrowDownToLine className="h-4 w-4" />
              </span>
            </div>
            {msg.caption && <p className="mt-1.5 text-[13px] leading-snug text-[#111b21]">{msg.caption}</p>}
          </>
        )}

        {msg.kind === 'bot' && (
          <p className="text-[14px] leading-snug whitespace-pre-line text-[#111b21]">{msg.text}</p>
        )}

        <p className="mt-1 text-right text-[10.5px] text-[#667781]">{msg.time}</p>
      </div>

      {/* interactive reply buttons */}
      {msg.buttons && (
        <div className="border-t border-[#e9edef]">
          {msg.buttons.map((b) => (
            <button
              key={b.act}
              type="button"
              disabled={!active}
              onClick={() => onAct(b.act, b.label)}
              className="block w-full border-b border-[#e9edef] py-2.5 text-center text-[13.5px] font-medium text-[#00a5f4] transition-colors last:border-0 enabled:hover:bg-[#f5f6f6] disabled:opacity-45"
            >
              {b.label}
            </button>
          ))}
        </div>
      )}

      {/* option chips */}
      {msg.chips && (
        <div className="flex flex-wrap gap-1.5 px-3 pb-2.5">
          {msg.chips.map((c) => (
            <button
              key={c.act}
              type="button"
              disabled={!active}
              onClick={() => onAct(c.act, c.label)}
              className="rounded-full border border-[#008069] px-3 py-1.5 text-[12.5px] font-semibold text-[#008069] transition-colors enabled:hover:bg-[#008069] enabled:hover:text-white disabled:opacity-45"
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
