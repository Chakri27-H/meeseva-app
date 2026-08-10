import { ArrowDownToLine, CheckCheck, FileText } from 'lucide-react'
import { CONFETTI } from './data'
import type { Msg } from './types'

export function Message({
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
                className="block w-full border-b border-[#e9edef] py-2.5 text-center text-[13.5px] font-medium text-[#00a5f4] transition-colors last:border-0 enabled:cursor-pointer enabled:hover:bg-[#f5f6f6] disabled:opacity-45"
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
              className="block w-full border-b border-[#e9edef] py-2.5 text-center text-[13.5px] font-medium text-[#00a5f4] transition-colors last:border-0 enabled:cursor-pointer enabled:hover:bg-[#f5f6f6] disabled:opacity-45"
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
              className="rounded-full border border-[#008069] px-3 py-1.5 text-[12.5px] font-semibold text-[#008069] transition-colors enabled:cursor-pointer enabled:hover:bg-[#008069] enabled:hover:text-white disabled:opacity-45"
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
