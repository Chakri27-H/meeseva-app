import { useA11y } from '@/lib/a11y'
import { cn } from '@/lib/utils'

/**
 * Official MeeSeva + Government of Telangana lockup: the two logo marks
 * shown side by side, separated by a thin divider.
 *
 * `onLight` describes the surface the lockup sits on. The dark theme turns
 * those light surfaces dark, so the white mark is used there instead, which is
 * why the choice is made here rather than by each caller.
 */
export function MeeSevaLogo({
  className,
  onLight = true,
}: {
  className?: string
  onLight?: boolean
}) {
  const { theme } = useA11y()
  const onDarkSurface = !onLight || theme === 'dark'

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <img
        data-brand-logo=""
        src={onDarkSurface ? '/images/Mee Seva White logo.png' : '/images/Mee Seva logo.png'}
        alt="MeeSeva"
        width={167}
        height={152}
        className="h-11 w-auto shrink-0"
      />
      <span
        className={cn('h-9 w-px shrink-0', onDarkSurface ? 'bg-white/25' : 'bg-border')}
        aria-hidden="true"
      />
      <img
        data-brand-logo=""
        src="/images/TELANGANA GOVT. 1.png"
        alt="Government of Telangana"
        width={169}
        height={169}
        className="h-11 w-auto shrink-0"
      />
    </div>
  )
}
