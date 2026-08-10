import { useId } from 'react'
import { useLang } from '@/lib/i18n'

/** Controlled text input with validation state and a trailing adornment slot. */
export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  autoComplete,
  inputMode,
  disabled = false,
  invalid = false,
  required = false,
  autoFocus = false,
  adornment,
  onEnter,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  autoComplete?: string
  inputMode?: 'numeric' | 'text' | 'tel'
  disabled?: boolean
  invalid?: boolean
  required?: boolean
  autoFocus?: boolean
  adornment?: React.ReactNode
  onEnter?: () => void
}) {
  const { t } = useLang()
  const id = useId()
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="ml-0.5 text-destructive">
              *
            </span>
            <span className="sr-only"> ({t('form.required')})</span>
          </>
        )}
      </label>
      <div className="relative">
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && onEnter) onEnter()
          }}
          placeholder={placeholder}
          type={type}
          autoComplete={autoComplete}
          inputMode={inputMode}
          disabled={disabled}
          required={required}
          autoFocus={autoFocus}
          aria-required={required || undefined}
          aria-invalid={invalid || undefined}
          className={`w-full rounded-lg border-[1.5px] px-4 py-3.5 text-[15px] text-ink outline-none transition-all placeholder:text-muted-foreground/70 focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground ${
            invalid ? 'border-destructive' : 'border-border'
          } ${adornment ? 'pr-11' : ''}`}
        />
        {adornment}
      </div>
    </div>
  )
}
