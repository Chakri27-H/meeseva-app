import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * The "Happening" mascot, a friendly badge face whose eyes blink on a loop
 * and whose features turn to follow the mouse pointer.
 */
export function HappeningMascot({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const faceRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const MAX = 46 // maximum feature shift, in SVG user units
    let raf = 0

    function onMove(e: MouseEvent) {
      const svg = svgRef.current
      const face = faceRef.current
      if (!svg || !face) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = svg.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const dx = e.clientX - cx
        const dy = e.clientY - cy
        const dist = Math.hypot(dx, dy) || 1
        const mag = Math.min(dist / 260, 1) // gentle when near, full when far
        const ox = (dx / dist) * MAX * mag
        const oy = (dy / dist) * MAX * mag
        face.style.transform = `translate(${ox}px, ${oy}px)`
      })
    }

    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 924 924"
      className={cn('shrink-0', className)}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Happening"
    >
      <style>{`
        .hap-sun { transform-box: fill-box; transform-origin: center; animation: hap-spin 22s linear infinite; }
        @keyframes hap-spin { to { transform: rotate(360deg); } }
        .hap-face { transition: transform 0.15s ease-out; will-change: transform; }
        .hap-eye { transform-box: fill-box; transform-origin: 50% 100%; animation: hap-blink 4.5s infinite; }
        @keyframes hap-blink {
          0%, 90%, 100% { transform: scaleY(1); }
          93%, 95% { transform: scaleY(0.08); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hap-sun, .hap-eye { animation: none; }
          .hap-face { transition: none; }
        }
      `}</style>
      <path
        className="hap-sun"
        opacity="0.8"
        d="M439.937 60.3487C447.456 39.7816 476.544 39.7816 484.063 60.3487L526.31 175.905C531.738 190.75 549.982 196.107 562.573 186.553L660.588 112.181C678.033 98.9442 702.504 114.67 697.71 136.038L670.776 256.09C667.316 271.513 679.767 285.883 695.526 284.653L818.19 275.079C840.022 273.374 852.105 299.834 836.52 315.217L748.957 401.651C737.708 412.754 740.414 431.575 754.335 439.06L862.703 497.322C881.991 507.692 877.851 536.484 856.423 541L736.031 566.371C720.564 569.631 712.665 586.927 720.33 600.75L779.996 708.351C790.616 727.503 771.567 749.486 751.099 741.7L636.102 697.955C621.328 692.335 605.333 702.615 604.307 718.388L596.328 841.166C594.908 863.018 566.998 871.213 553.989 853.598L480.897 754.624C471.507 741.91 452.493 741.91 443.103 754.624L370.011 853.598C357.002 871.213 329.092 863.018 327.672 841.166L319.693 718.388C318.667 702.615 302.672 692.335 287.898 697.955L172.901 741.7C152.433 749.486 133.384 727.503 144.004 708.351L203.67 600.75C211.335 586.927 203.436 569.631 187.969 566.371L67.5768 541C46.149 536.484 42.0094 507.692 61.297 497.322L169.665 439.06C183.586 431.575 186.292 412.754 175.043 401.651L87.4797 315.217C71.8949 299.834 83.9785 273.374 105.811 275.079L228.474 284.653C244.233 285.883 256.684 271.513 253.224 256.09L226.29 136.038C221.496 114.67 245.967 98.9442 263.412 112.181L361.427 186.553C374.018 196.107 392.262 190.75 397.69 175.905L439.937 60.3487Z"
        fill="#2881E7"
      />
      <circle cx="462" cy="462" r="250.576" fill="#2881E7" />
      <g ref={faceRef} className="hap-face">
        <path
          d="M328.881 383.695C372.611 430.968 485.515 497.15 587.288 383.695"
          stroke="white"
          strokeWidth="7.83051"
          strokeLinecap="round"
          fill="none"
        />
        <path
          className="hap-eye"
          d="M446.339 356.289C446.339 351.661 445.427 347.079 443.656 342.804C441.885 338.529 439.29 334.644 436.018 331.372C432.746 328.1 428.861 325.504 424.586 323.734C420.311 321.963 415.729 321.051 411.101 321.051C406.474 321.051 401.892 321.963 397.616 323.734C393.341 325.504 389.457 328.1 386.185 331.372C382.913 334.644 380.317 338.529 378.546 342.804C376.775 347.079 375.864 351.661 375.864 356.289L411.101 356.289H446.339Z"
          fill="white"
        />
        <path
          className="hap-eye"
          d="M548.135 356.289C548.135 351.661 547.224 347.079 545.453 342.804C543.682 338.529 541.087 334.644 537.814 331.372C534.542 328.1 530.658 325.504 526.383 323.734C522.107 321.963 517.525 321.051 512.898 321.051C508.271 321.051 503.688 321.963 499.413 323.734C495.138 325.504 491.254 328.1 487.981 331.372C484.709 334.644 482.114 338.529 480.343 342.804C478.572 347.079 477.661 351.661 477.661 356.289L512.898 356.289H548.135Z"
          fill="white"
        />
      </g>
    </svg>
  )
}
