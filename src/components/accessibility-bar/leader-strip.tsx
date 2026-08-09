const LEADERS = [
  { img: '/images/Revanth reddy.jpg', width: 819, height: 991, roleKey: 'leader.cm.role', nameKey: 'leader.cm.name' },
  { img: '/images/Sridhar babu.jpeg', width: 924, height: 1280, roleKey: 'leader.it.role', nameKey: 'leader.it.name' },
]

type Leader = (typeof LEADERS)[number]

function LeaderAvatar({ leader, t }: { leader: Leader; t: (key: string) => string }) {
  return (
    <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-white/30">
      <img
        src={leader.img}
        alt={t(leader.nameKey)}
        width={leader.width}
        height={leader.height}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </span>
  )
}

/** Avatars below lg; full portrait + role + name from lg up. */
export function LeaderStrip({ t }: { t: (key: string) => string }) {
  return (
    <>
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5 lg:hidden">
        {LEADERS.map((l) => (
          <LeaderAvatar key={l.img} leader={l} t={t} />
        ))}
      </div>
      <div className="hidden shrink-0 items-center gap-6 lg:flex">
        {LEADERS.map((l) => (
          <span key={l.img} className="flex items-center gap-2.5 whitespace-nowrap">
            <LeaderAvatar leader={l} t={t} />
            <span className="leading-tight">
              <span className="block text-[9.5px] uppercase tracking-[0.12em] text-white/45">{t(l.roleKey)}</span>
              <span className="block text-[12px] font-semibold text-white">{t(l.nameKey)}</span>
            </span>
          </span>
        ))}
      </div>
    </>
  )
}
