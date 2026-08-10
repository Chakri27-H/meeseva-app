import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import { cn } from './utils'

type ToastVariant = 'error' | 'success' | 'info'
type ToastItem = { id: number; message: string; variant: ToastVariant }

type ToastContextValue = {
  toasts: ToastItem[]
  dismiss: (id: number) => void
  push: (message: string, variant: ToastVariant) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const TOAST_MS = 5000

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const idRef = useRef(0)

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const push = useCallback(
    (message: string, variant: ToastVariant) => {
      const id = ++idRef.current
      setToasts((prev) => [...prev, { id, message, variant }])
      window.setTimeout(() => dismiss(id), TOAST_MS)
    },
    [dismiss],
  )

  return <ToastContext.Provider value={{ toasts, dismiss, push }}>{children}</ToastContext.Provider>
}

/** Reads the same context ToastProvider writes to, so it must render inside it. */
export function ToastHost() {
  const ctx = useContext(ToastContext)
  if (!ctx || ctx.toasts.length === 0) return null

  const variantStyle: Record<ToastVariant, { icon: typeof CircleAlert; className: string }> = {
    error: { icon: CircleAlert, className: 'border-destructive/25 bg-destructive/10 text-destructive' },
    success: {
      icon: CircleCheck,
      className: 'border-status-available/25 bg-status-available-soft text-status-available',
    },
    info: { icon: Info, className: 'border-border bg-card text-ink' },
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[calc(var(--a11y-bar-h)+16px)] z-[100] flex flex-col items-center gap-2 px-4">
      {ctx.toasts.map((t) => {
        const { icon: Icon, className } = variantStyle[t.variant]
        return (
          <div
            key={t.id}
            role="alert"
            style={{ animation: 'meeseva-toast 0.35s ease' }}
            className={cn(
              'pointer-events-auto flex w-full max-w-md items-start gap-2.5 rounded-xl border px-4 py-3 text-[13.5px] font-medium shadow-[0_16px_40px_rgba(0,0,0,0.18)] backdrop-blur',
              className,
            )}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="flex-1">{t.message}</span>
            <button
              type="button"
              onClick={() => ctx.dismiss(t.id)}
              aria-label="Dismiss"
              className="shrink-0 cursor-pointer opacity-60 transition-opacity hover:opacity-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return {
    error: (message: string) => ctx.push(message, 'error'),
    success: (message: string) => ctx.push(message, 'success'),
    info: (message: string) => ctx.push(message, 'info'),
  }
}
