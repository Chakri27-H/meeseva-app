import { useEffect, useRef, useState, type RefObject } from 'react'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Keyboard-accessible modal/overlay behavior in one hook: while `active`,
 * Tab/Shift+Tab can't leave `containerRef`, and if nothing inside already
 * claimed focus (e.g. via autoFocus) the first focusable element gets it.
 * When `active` goes back to false, focus returns to whatever was focused
 * right before it turned on. Doesn't own Escape-to-close or scroll-lock —
 * callers keep those as their own small effect, same as before this hook
 * existed.
 */
export function useFocusTrap(containerRef: RefObject<HTMLElement | null>, active: boolean): void {
  const openerRef = useRef<HTMLElement | null>(null)

  // capture the opener during render, before any autoFocus inside the
  // container can steal focus in the commit phase — same "adjust state
  // while rendering" idiom ConsentModal already uses for its own reset logic
  const [prevActive, setPrevActive] = useState(active)
  if (active !== prevActive) {
    setPrevActive(active)
    if (active) {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    }
  }

  useEffect(() => {
    if (!active) return
    const container = containerRef.current
    if (!container) return

    const getFocusable = () => Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))

    if (!container.contains(document.activeElement)) {
      getFocusable()[0]?.focus()
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Tab') return
      const focusable = getFocusable()
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [active, containerRef])

  useEffect(() => {
    if (active) return
    const opener = openerRef.current
    if (opener && document.contains(opener)) opener.focus()
  }, [active])
}
