import { cn } from '@/lib/utils'

/**
 * One segmented-control button. Fixed height so every control in the bar shares
 * a box: the A / A+ labels differ in font size on purpose, and without this
 * their active pills would come out different heights.
 */
export function Segment({
  active,
  label,
  title,
  onClick,
  className,
}: {
  active: boolean
  label: React.ReactNode
  title: string
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      aria-pressed={active}
      className={cn(
        'inline-flex h-7 min-w-[28px] cursor-pointer items-center justify-center rounded px-2 font-medium leading-none transition-colors sm:px-2.5',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
        active ? 'bg-white text-brand-deep' : 'text-white/80 hover:bg-white/15 hover:text-white',
        className,
      )}
    >
      {label}
    </button>
  )
}
