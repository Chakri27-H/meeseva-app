import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  BadgeCheck,
  BatteryFull,
  MoreVertical,
  Phone,
  RotateCcw,
  SendHorizontal,
  Signal,
  Smile,
  Video,
  Wifi,
} from 'lucide-react'
import { runAction } from './action-handler'
import { matchService, TYPING_MS, CHAIN_MS, NUDGE_IDLE_MS, TOAST_MS, NUDGES } from './data'
import { startService, welcome } from './flow-builders'
import { Message } from './message'
import { routeText } from './route-text'
import { ServicesSidebar } from './services-sidebar'
import type { ChatCtx, FlowState, Msg, NewMsg, Nudge } from './types'

/* ---------------------------------------------------------------------------
 * A conversational MeeSeva assistant on WhatsApp, not a fixed script.
 * The user can tap chips, tap interactive buttons, or type free text
 * ("I want my birth certificate", "pay bill") and the bot routes by intent.
 * ------------------------------------------------------------------------- */

const timeNow = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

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
  const flowRef = useRef<FlowState>({})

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

  const ctx: ChatCtx = { send, flow: flowRef, pushNudge }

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

  const handleAction = (act: string, label: string) => runAction(ctx, act, label)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text || typing) return
    setDraft('')
    routeText(ctx, text)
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
      send([...welcome(false), ...startService(flowRef, svc, null, true)])
    } else {
      send(welcome())
    }
  }

  useEffect(() => {
    // restart() clears/schedules window timers and drives the async chat
    // simulation — genuine external-system sync, not derivable state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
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
                  className="flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11.5px] font-semibold transition-colors hover:bg-white/25"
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
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-[#008069] text-white shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
              >
                <SendHorizontal className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>

        <ServicesSidebar onAction={handleAction} />
      </div>
    </div>
  )
}
