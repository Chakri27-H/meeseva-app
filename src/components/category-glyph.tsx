import { useState } from 'react'
import { CATEGORY_ICON, CATEGORY_PHOTO } from '@/lib/category-meta'
import { cn } from '@/lib/utils'

/**
 * The mark for a life stage: its photograph when one exists, otherwise the
 * lucide icon. Decorative in both cases, since every use is followed by the
 * stage name in text.
 *
 * A photo fills its container while an icon needs breathing room around it, so
 * the two take separate sizing classes; `className` carries whatever applies to
 * both (transitions, and so on).
 *
 * If the photo file is missing the component falls back to the icon rather than
 * rendering a broken image, so dropping a file into public/images/ is the only
 * step needed to switch a stage over.
 */
export function CategoryGlyph({
  id,
  className,
  photoClassName = 'h-11 w-11',
  iconClassName = 'h-10 w-10 text-orange',
}: {
  id: string
  className?: string
  photoClassName?: string
  iconClassName?: string
}) {
  const [photoFailed, setPhotoFailed] = useState(false)
  const photo = CATEGORY_PHOTO[id]
  const Icon = CATEGORY_ICON[id]

  if (photo && !photoFailed) {
    return (
      <img
        src={photo}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={() => setPhotoFailed(true)}
        className={cn('shrink-0 rounded-full object-cover', photoClassName, className)}
      />
    )
  }

  return <Icon aria-hidden="true" className={cn('shrink-0', iconClassName, className)} strokeWidth={1.5} />
}
