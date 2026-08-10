import { FileText } from 'lucide-react'
import type { CertStatusRecord } from '@/lib/aadhaar-kyc/types'

export function CertificateRow({
  label,
  record,
  onPreview,
}: {
  label: string
  record: CertStatusRecord
  onPreview: () => void
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5 text-[13.5px] last:border-0">
      <div className="min-w-0 flex-1">
        <b className="block font-medium text-ink">{label}</b>
        <span className="block text-[12px] text-muted-foreground">
          {record.Status} · {record.Approved_dt || record.Transaction_Dt}
        </span>
      </div>
      <button
        type="button"
        onClick={onPreview}
        aria-label={`Preview ${label} certificate`}
        className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg bg-brand-soft text-brand transition-colors hover:bg-brand hover:text-primary-foreground"
      >
        <FileText className="h-4.5 w-4.5" />
      </button>
    </div>
  )
}
