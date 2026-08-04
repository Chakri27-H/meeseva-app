import { useEffect, useRef, useState } from 'react'
import { STATS } from '@/lib/catalogue'
import { useLang } from '@/lib/i18n'

const ITEMS: { key: keyof typeof STATS; accent?: boolean }[] = [
  { key: 'total' },
  { key: 'avail' },
  { key: 'partial' },
  { key: 'new', accent: true },
  { key: 'central' },
]

function useCountUp(target: number, run: boolean) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!run) return
    let v = 0
    const step = Math.max(1, Math.round(target / 45))
    const t = setInterval(() => {
      v += step
      if (v >= target) {
        v = target
        clearInterval(t)
      }
      setValue(v)
    }, 20)
    return () => clearInterval(t)
  }, [target, run])
  return value
}

function Stat({ target, label, accent, run }: { target: number; label: string; accent?: boolean; run: boolean }) {
  const value = useCountUp(target, run)
  return (
    <div className="px-2 py-3.5 text-center">
      <div
        className={`font-heading text-4xl font-extrabold leading-none tracking-tight sm:text-[44px] ${
          accent ? 'text-orange' : 'text-navy'
        }`}
      >
        {value.toLocaleString('en-IN')}
      </div>
      <div className="mt-2.5 text-[13.5px] text-muted-foreground">{label}</div>
    </div>
  )
}

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(false)
  const { t } = useLang()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setRun(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setRun(true)
            io.disconnect()
          }
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    // Failsafe so the numbers never remain stuck at zero.
    const t = window.setTimeout(() => setRun(true), 1500)
    return () => {
      io.disconnect()
      window.clearTimeout(t)
    }
  }, [])

  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 sm:pb-26">
        <div ref={ref} className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {ITEMS.map((it) => (
            <Stat key={it.key} target={STATS[it.key]} label={t(`stat.${it.key}`)} accent={it.accent} run={run} />
          ))}
        </div>
      </div>
    </section>
  )
}
