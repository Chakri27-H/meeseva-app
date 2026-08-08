import { BILLS, FOLLOW_UP, MAIN_MENU } from './data'
import type { FlowRef, NewMsg, ServiceDef } from './types'

export const cardFor = (svc: ServiceDef, rows?: [string, string][]): NewMsg => ({
  kind: 'card',
  title: `${svc.emoji} Application details, ${svc.label}`,
  rows: rows ?? svc.rows,
  footer: 'Please confirm these details to submit your application.',
  buttons: [
    { label: '✅ Approve', act: 'approve:x' },
    { label: '✏️ Request changes', act: 'request:x' },
  ],
})

export function startService(
  flow: FlowRef,
  svc: ServiceDef,
  userLabel: string | null,
  viaPortal = false,
): NewMsg[] {
  flow.current = { svc, rows: [...svc.rows], awaiting: 'approval' }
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

export function approveFlow(flow: FlowRef): NewMsg[] {
  const svc = flow.current.svc!
  flow.current = {}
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

export function requestChanges(flow: FlowRef): NewMsg[] {
  flow.current.awaiting = 'field'
  return [
    { kind: 'user', text: '✏️ Request changes' },
    {
      kind: 'bot',
      text: 'No problem! Which detail would you like to update?',
      chips: (flow.current.rows ?? []).map(([k]) => ({ label: k, act: `field:${k}` })),
    },
  ]
}

export function askFieldValue(flow: FlowRef, field: string): NewMsg[] {
  flow.current.awaiting = 'value'
  flow.current.field = field
  return [
    { kind: 'user', text: field },
    {
      kind: 'bot',
      text: `Sure, please type the new ${field.toLowerCase()} in the message box below 👇`,
    },
  ]
}

export function applyFieldValue(flow: FlowRef, value: string): NewMsg[] {
  const svc = flow.current.svc!
  flow.current.rows = (flow.current.rows ?? []).map(([k, v]) => (k === flow.current.field ? [k, value] : [k, v])) as [
    string,
    string,
  ][]
  flow.current.awaiting = 'approval'
  const field = flow.current.field
  flow.current.field = undefined
  return [
    { kind: 'user', text: value },
    { kind: 'bot', text: `Done ✅ I have updated the ${field?.toLowerCase()}. Here are your revised details:` },
    cardFor(svc, flow.current.rows),
  ]
}

export function billFlow(flow: FlowRef, key: 'elec' | 'water', userLabel: string | null): NewMsg[] {
  const b = BILLS[key]
  flow.current = {}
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

export function darshanFlow(flow: FlowRef, userLabel: string | null): NewMsg[] {
  flow.current = {}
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

export const welcome = (withMenu = true): NewMsg[] => [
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
