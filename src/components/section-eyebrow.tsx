import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function SectionEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'mb-4 inline-flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.18em] text-orange',
        className,
      )}
    >
      <span className="h-0.5 w-7 rounded-full bg-orange" />
      {children}
    </span>
  )
}
