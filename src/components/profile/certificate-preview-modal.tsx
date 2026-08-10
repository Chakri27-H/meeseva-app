import { useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { certificateToPdfUrl } from '@/lib/aadhaar-kyc/certStatusClient'
import { useFocusTrap } from '@/lib/use-focus-trap'
import type { CertStatusRecord } from '@/lib/aadhaar-kyc/types'

/** PDF preview for a certificate row — same dialog/backdrop/escape/scroll-lock pattern as consent-modal. */
export function CertificatePreviewModal({
  record,
  label,
  onClose,
}: {
  record: CertStatusRecord | null
  label: string
  onClose: () => void
}) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  // the blob URL is only good for as long as this record is open — build it fresh per
  // record and revoke the *raw* url on the way out (revokeObjectURL ignores the
  // #toolbar=... fragment used for the iframe, so it must be stripped off first)
  useEffect(() => {
    if (!record) {
      setPdfUrl(null)
      return
    }
    const url = certificateToPdfUrl(record.Certificate)
    setPdfUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [record])

  useEffect(() => {
    if (!record) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [record, onClose])

  useFocusTrap(cardRef, Boolean(record && pdfUrl))

  if (!record || !pdfUrl) return null

  return (
    <div
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[rgba(1,30,20,0.62)] p-5 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${label} certificate preview`}
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[85vh] w-full max-w-3xl cursor-auto flex-col overflow-hidden rounded-2xl bg-white shadow-[0_40px_90px_rgba(0,0,0,0.45)]"
      >
        <div className="relative min-h-0 flex-1 overflow-hidden bg-white [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <iframe
            src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={`${label} certificate`}
            scrolling="no"
            className="absolute inset-0 h-full w-[calc(100%+18px)] border-0 bg-white"
          />
        </div>
        <div className="flex shrink-0 items-center justify-end gap-3 border-t border-border bg-card px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border-[1.5px] border-border px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            Cancel
          </button>
          <a
            href={pdfUrl}
            download={`${label.replace(/\s+/g, '-')}-certificate.pdf`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-orange px-6 py-2.5 text-sm font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22]"
          >
            <Download className="h-4 w-4" /> Download
          </a>
        </div>
      </div>
    </div>
  )
}
