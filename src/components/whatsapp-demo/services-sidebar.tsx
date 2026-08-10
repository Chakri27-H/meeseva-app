import { HappeningMascot } from '../happening-mascot'
import { SIDEBAR } from './data'

export function ServicesSidebar({ onAction }: { onAction: (act: string, label: string) => void }) {
  return (
    <aside className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:sticky lg:top-8 lg:w-[300px]">
      <h2 className="text-[15px] font-extrabold tracking-wide uppercase">Services</h2>
      <p className="mt-0.5 mb-4 text-[12px] text-white/55">
        Jump to any service, or just type in the chat. Life-event nudges also arrive on their own whenever the chat
        is idle.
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
                  onClick={() => onAction(item.act, `${item.emoji} ${item.label}`)}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left text-[13px] font-medium transition-colors hover:border-white/25 hover:bg-white/10"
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
  )
}
