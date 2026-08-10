import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

/**
 * Floating bottom-right scroll cue. Always visible for as long as the page
 * renders it — visibility is controlled by the caller mounting/unmounting it
 * per page/view, not by scroll position.
 *
 * Points down near the top (click scrolls to `targetId`); once scrolled past
 * that point it rotates to point up (click scrolls back to top).
 */
export function ScrollDownButton({ targetId }: { targetId: string }) {
  const [bounce, setBounce] = useState(true)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setBounce(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleClick() {
    if (scrolled) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={scrolled ? 'Scroll to top' : 'Scroll to services'}
      className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-brand text-primary-foreground shadow-[0_10px_28px_rgba(1,97,59,0.35)] hover:bg-brand/90 ${
        !scrolled && bounce ? 'animate-bounce' : ''
      }`}
    >
      <ChevronDown
        className={`h-6 w-6 transition-transform duration-300 ${scrolled ? '-rotate-180' : ''}`}
        strokeWidth={2.5}
      />
    </button>
  )
}
