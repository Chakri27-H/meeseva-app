import { BILLS, BILL_MENU, CERT_MENU, FOLLOW_UP, MAIN_MENU, NUDGES, PROP_MENU, SERVICES } from './data'
import {
  approveFlow,
  askFieldValue,
  billFlow,
  darshanFlow,
  requestChanges,
  startService,
} from './flow-builders'
import type { ChatCtx } from './types'

/** Dispatches a chip/button/sidebar action (e.g. `"svc:birth"`) to the matching flow. */
export function runAction(ctx: ChatCtx, act: string, label: string) {
  const { send, flow, pushNudge } = ctx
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
      if (svc) send(startService(flow, svc, label))
      break
    }

    case 'approve':
      if (flow.current.svc) send(approveFlow(flow))
      break

    case 'request':
      if (flow.current.svc) send(requestChanges(flow))
      break

    case 'field':
      send(askFieldValue(flow, arg))
      break

    case 'bill':
      send(billFlow(flow, arg as 'elec' | 'water', label))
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
      send(darshanFlow(flow, label))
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
