import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Fades and rises its children into view when scrolled into the viewport.
 *
 * Safety-first: content is ALWAYS rendered and visible. The entrance
 * animation is a progressive enhancement, if IntersectionObserver never
 * fires (or JS is disabled), the children simply appear with no animation,
 * never hidden.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  // Track whether we should run the entrance animation this session.
  const [animate, setAnimate] = useState(false)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') return

    const el = ref.current
    if (!el) return

    // Opt into the hidden->shown animation now that JS is running.
    setAnimate(true)

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) {
      // Already in view at mount, reveal on next frame so the transition runs.
      requestAnimationFrame(() => setEntered(true))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setEntered(true)
            io.disconnect()
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)

    // Failsafe: never leave content hidden.
    const t = window.setTimeout(() => setEntered(true), 1200)
    return () => {
      io.disconnect()
      window.clearTimeout(t)
    }
  }, [])

  const hidden = animate && !entered

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? `translateY(${y}px)` : 'translateY(0)',
        transition: `opacity 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}
