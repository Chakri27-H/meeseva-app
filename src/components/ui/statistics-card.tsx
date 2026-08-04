import NumberFlow from '@number-flow/react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

import { STATS } from '@/lib/catalogue'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const css = `
.candy-bg {
  background-color: hsl(0 0% 96% / 0.02);
  background-image: linear-gradient(
    135deg,
    hsl(0 0% 92%) 25%,
    transparent 25.5%,
    transparent 50%,
    hsl(0 0% 92%) 50.5%,
    hsl(0 0% 92%) 75%,
    transparent 75.5%,
    transparent
  );
  background-size: 10px 10px;
}`

/** MeeSeva service-band breakdown as an animated bar chart. */
export function Stats() {
  const { t } = useLang()

  const bars = [
    { value: STATS.avail, labelKey: 'chip.available', delay: 0.2 },
    { value: STATS.partial, labelKey: 'chip.partial', delay: 0.4 },
    { value: STATS.new, labelKey: 'chip.new', highlight: true, showToolTip: true, delay: 0.6 },
    { value: STATS.central, labelKey: 'chip.central', delay: 0.8 },
  ]
  const max = Math.max(...bars.map((b) => b.value))

  return (
    <section className="bg-muted">
      <style>{css}</style>
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-26">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-[37px]">
            {t('statsviz.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl tracking-tight text-muted-foreground sm:text-lg">
            {t('statsviz.subtitle')}
          </p>
        </div>

        <div className="relative mx-auto mt-16 flex h-[26rem] max-w-3xl items-end justify-center gap-4 sm:gap-8">
          {bars.map((bar, index) => (
            <motion.div
              key={bar.labelKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.15, type: 'spring', damping: 12 }}
              className="h-full w-full max-w-[104px]"
            >
              <BarChart
                value={bar.value}
                pct={30 + (bar.value / max) * 70}
                label={t(bar.labelKey)}
                tooltip={t('statsviz.tooltip')}
                highlight={bar.highlight}
                showToolTip={bar.showToolTip}
                delay={bar.delay}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BarChart({
  value,
  pct,
  label,
  tooltip,
  highlight = false,
  showToolTip = false,
  delay = 0,
}: {
  value: number
  pct: number
  label: string
  tooltip: string
  highlight?: boolean
  showToolTip?: boolean
  delay?: number
}) {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const id = setTimeout(() => setShown(value), delay * 1000 + 250)
    return () => clearTimeout(id)
  }, [value, delay])

  const fill = highlight ? 'bg-orange text-orange-foreground' : 'bg-brand text-primary-foreground'

  return (
    <div className="group relative flex h-full w-full flex-col">
      <div className="candy-bg relative h-full w-full overflow-hidden rounded-[32px]">
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: `${pct}%` }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, type: 'spring', damping: 20, delay }}
          className={cn('absolute bottom-0 w-full rounded-[32px] p-3', fill)}
        >
          <div className="relative flex h-14 w-full items-center justify-center rounded-full bg-white/15 text-xl font-bold tracking-tight">
            <NumberFlow value={shown} />
          </div>

          {showToolTip && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: 'spring', damping: 15, delay: delay + 0.3 }}
              className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-navy px-3 py-1.5 text-xs font-semibold text-white"
            >
              {tooltip}
              <svg
                className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-navy"
                width="12"
                height="8"
                viewBox="0 0 10 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M3.8 6.7c.6 1 2.1 1 2.7 0L9.6 2C10.2 1 9.5-.3 8.3-.3H2.1C.9-.3.1 1 .7 2L3.8 6.7Z" fill="currentColor" />
              </svg>
            </motion.div>
          )}
        </motion.div>
      </div>
      <p className="mx-auto mt-3 w-fit text-center text-[13px] font-medium tracking-tight text-muted-foreground">
        {label}
      </p>
    </div>
  )
}
