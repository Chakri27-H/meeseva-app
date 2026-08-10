import { useEffect, useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { TextField } from '@/components/consent-modal/text-field'
import { formatAadhaar } from '@/components/consent-modal/data'
import { AadhaarApiError } from '@/lib/aadhaar-kyc/client'
import { getAadhaarDetails } from '@/lib/aadhaar-kyc/detailsClient'
import { maskAadhaar } from '@/lib/aadhaar-kyc/mapToCitizen'
import { CERT_TYPES, certificateToPdfUrl, getCertStatus, type CertType } from '@/lib/aadhaar-kyc/certStatusClient'
import type { AadhaarDetailsResponse, CertStatusResponse } from '@/lib/aadhaar-kyc/types'

const SELECT_CLASS =
  'w-full rounded-lg border-[1.5px] border-border px-4 py-3.5 text-[15px] text-ink outline-none transition-all focus:border-brand focus:shadow-[0_0_0_3px_var(--brand-soft)] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground'

export function ProfileCheckPage() {
  const [aadhaar, setAadhaar] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<AadhaarDetailsResponse | null>(null)

  const [certType, setCertType] = useState<CertType>('income')
  const [certAadhaar, setCertAadhaar] = useState(CERT_TYPES[0].samples[0])
  const [certLoading, setCertLoading] = useState(false)
  const [certError, setCertError] = useState('')
  const [certResult, setCertResult] = useState<CertStatusResponse | null>(null)

  const aadhaarDigits = aadhaar.replace(/\D/g, '')
  const activeCertType = CERT_TYPES.find((c) => c.key === certType)!

  useEffect(() => {
    const prev = document.title
    document.title = 'Profile Check | Government of Telangana'
    return () => {
      document.title = prev
    }
  }, [])

  async function handleCheck() {
    if (aadhaarDigits.length !== 12) {
      setError('Enter a valid 12-digit Aadhaar number.')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const data = await getAadhaarDetails(aadhaarDigits)
      setResult(data)
    } catch (err) {
      setError(err instanceof AadhaarApiError ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleCertTypeChange(type: CertType) {
    setCertType(type)
    setCertAadhaar(CERT_TYPES.find((c) => c.key === type)!.samples[0])
    setCertResult(null)
    setCertError('')
  }

  async function handleCertCheck() {
    setCertLoading(true)
    setCertError('')
    setCertResult(null)
    try {
      const data = await getCertStatus(certType, certAadhaar)
      setCertResult(data)
    } catch (err) {
      setCertError(err instanceof AadhaarApiError ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setCertLoading(false)
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-xl px-4 py-16">
        <h1 className="text-2xl font-semibold text-navy">Profile Check</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          Dummy lookup — enter an Aadhaar number to fetch and display citizen details.
        </p>

        <TextField
          label="Aadhaar number"
          value={aadhaar}
          onChange={(v) => setAadhaar(formatAadhaar(v))}
          placeholder="XXXX XXXX XXXX"
          inputMode="numeric"
          autoComplete="off"
          disabled={loading}
          required
          invalid={Boolean(error) && aadhaarDigits.length !== 12}
          onEnter={handleCheck}
        />

        {error && <p className="-mt-2 mb-4 text-sm text-destructive">{error}</p>}

        <button
          type="button"
          onClick={handleCheck}
          disabled={loading}
          className="w-full rounded-lg bg-orange py-3.5 text-[15px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Checking…' : 'Check'}
        </button>

        {result && (
          <div className="mt-8 rounded-lg border border-border p-5">
            <h2 className="mb-3 text-lg font-semibold text-navy">{result.applicantData.applicantName}</h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
              <dt className="text-muted-foreground">Aadhaar</dt>
              <dd>{result.applicantData.aadhaarNumber}</dd>
              <dt className="text-muted-foreground">Mobile</dt>
              <dd>{result.applicantData.mobileNumber}</dd>
              <dt className="text-muted-foreground">Gender</dt>
              <dd>{result.applicantData.gender}</dd>
              <dt className="text-muted-foreground">Date of birth</dt>
              <dd>{result.applicantData.dateOfBirth}</dd>
              <dt className="text-muted-foreground">Address</dt>
              <dd>{result.applicantData.address}</dd>
            </dl>

            {result.familyMembers.length > 0 && (
              <>
                <h3 className="mt-5 mb-2 text-sm font-semibold text-navy">Family members</h3>
                <ul className="space-y-1 text-sm">
                  {result.familyMembers.map((m) => (
                    <li key={m.sno} className="flex justify-between gap-3 text-muted-foreground">
                      <span className="text-ink">{m.name}</span>
                      <span>
                        {m.age} yrs · {maskAadhaar(m.aadhaarNo)}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        <h2 className="mt-14 mb-1 text-2xl font-semibold text-navy">Certificate Status</h2>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          Pick a certificate type and a sample Aadhaar number, then check its status.
        </p>

        <div className="mb-4">
          <label className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">Certificate type</label>
          <select
            value={certType}
            onChange={(e) => handleCertTypeChange(e.target.value as CertType)}
            disabled={certLoading}
            className={SELECT_CLASS}
          >
            {CERT_TYPES.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="mb-1.5 block text-[12.5px] font-semibold text-muted-foreground">Aadhaar number</label>
          <select
            value={certAadhaar}
            onChange={(e) => setCertAadhaar(e.target.value)}
            disabled={certLoading}
            className={SELECT_CLASS}
          >
            {activeCertType.samples.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        {certError && <p className="-mt-2 mb-4 text-sm text-destructive">{certError}</p>}

        <button
          type="button"
          onClick={handleCertCheck}
          disabled={certLoading}
          className="w-full rounded-lg bg-orange py-3.5 text-[15px] font-semibold text-orange-foreground transition-colors hover:bg-[#d85f22] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
        >
          {certLoading ? 'Checking…' : 'Check'}
        </button>

        {certResult && certResult.Response.length === 0 && (
          <p className="mt-6 text-sm text-muted-foreground">No {activeCertType.label.toLowerCase()} record found for this Aadhaar number.</p>
        )}

        {certResult?.Response.map((rec) => (
          <div key={rec.Transaction_Id} className="mt-6 rounded-lg border border-border p-5">
            <h3 className="mb-3 text-lg font-semibold text-navy">{rec.Name}</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
              <dt className="text-muted-foreground">Application no.</dt>
              <dd>{rec.Application_No}</dd>
              <dt className="text-muted-foreground">Relation</dt>
              <dd>{rec.Relation_name}</dd>
              <dt className="text-muted-foreground">Service</dt>
              <dd>{rec.Service_Name}</dd>
              <dt className="text-muted-foreground">Status</dt>
              <dd>{rec.Status}</dd>
              {rec.Total_Income && (
                <>
                  <dt className="text-muted-foreground">Total income</dt>
                  <dd>₹{rec.Total_Income}</dd>
                </>
              )}
              {rec.ServiceType && (
                <>
                  <dt className="text-muted-foreground">Community</dt>
                  <dd>{rec.ServiceType}</dd>
                </>
              )}
              <dt className="text-muted-foreground">Applied</dt>
              <dd>{rec.Transaction_Dt}</dd>
              <dt className="text-muted-foreground">Approved</dt>
              <dd>
                {rec.Approved_dt} · {rec.Approved_By}
              </dd>
              <dt className="text-muted-foreground">Location</dt>
              <dd>
                {rec.Village ? `${rec.Village}, ` : ''}
                {rec.Mandal}, {rec.District}
              </dd>
              {rec.Purpose && (
                <>
                  <dt className="text-muted-foreground">Purpose</dt>
                  <dd>{rec.Purpose}</dd>
                </>
              )}
            </dl>

            {rec.Certificate && (
              <button
                type="button"
                onClick={() => window.open(certificateToPdfUrl(rec.Certificate), '_blank', 'noopener')}
                className="mt-4 text-sm font-semibold text-brand underline-offset-4 hover:underline cursor-pointer"
              >
                View certificate (PDF)
              </button>
            )}
          </div>
        ))}
      </main>
      <SiteFooter />
    </>
  )
}
