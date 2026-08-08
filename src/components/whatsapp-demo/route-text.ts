import { runAction } from './action-handler'
import { BILL_MENU, CERT_MENU, MAIN_MENU, PROP_MENU, SERVICES } from './data'
import { applyFieldValue, approveFlow, billFlow, darshanFlow, requestChanges, startService } from './flow-builders'
import type { ChatCtx, NewMsg } from './types'

/** Routes free-typed text ("I want my birth certificate", "pay bill") to the matching flow. */
export function routeText(ctx: ChatCtx, text: string) {
  const { send, flow } = ctx
  const f = flow.current
  const q = text.toLowerCase()
  const user: NewMsg = { kind: 'user', text }

  // mid-flow: typing the new value for a field being changed
  if (f.awaiting === 'value' && f.field && f.svc) {
    send(applyFieldValue(flow, text))
    return
  }
  // mid-flow: "approve" / "change" typed instead of tapped
  if (f.awaiting === 'approval' && f.svc) {
    if (/\b(approve|yes|confirm|ok|okay|correct)\b/.test(q)) {
      send(approveFlow(flow))
      return
    }
    if (/\b(change|edit|update|wrong|incorrect)\b/.test(q)) {
      send(requestChanges(flow))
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
  if (/birth/.test(q)) return send(startService(flow, SERVICES[0], text))
  if (/income/.test(q)) return send(startService(flow, SERVICES[1], text))
  if (/caste|community/.test(q)) return send(startService(flow, SERVICES[2], text))
  if (/licen[cs]e|driving|llr/.test(q)) return send(startService(flow, SERVICES[3], text))
  if (/\brti\b|right to information/.test(q)) return send(startService(flow, SERVICES[4], text))
  if (/electric|power|current bill/.test(q)) return send(billFlow(flow, 'elec', text))
  if (/water/.test(q)) return send(billFlow(flow, 'water', text))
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
  if (/market|land value|property value/.test(q)) return runAction(ctx, 'prop:mv', text)
  if (/stamp/.test(q)) return runAction(ctx, 'prop:stamp', text)
  if (/property/.test(q)) {
    send([user, { kind: 'bot', text: 'Which property service do you need?', chips: PROP_MENU }])
    return
  }
  if (/temple|darshan|yadadri/.test(q)) return send(darshanFlow(flow, text))
  if (/vaccin/.test(q)) {
    send([user])
    runAction(ctx, 'life:vaccine', text)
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
