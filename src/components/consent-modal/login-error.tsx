import { CircleAlert } from 'lucide-react'

export function LoginError({ message }: { message: string }) {
  if (!message) return null
  return (
    <p role="alert" className="-mt-1 mb-3 flex items-center gap-1.5 text-[12.5px] font-medium text-destructive">
      <CircleAlert className="h-4 w-4 shrink-0" /> {message}
    </p>
  )
}
