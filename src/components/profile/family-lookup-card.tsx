import { maskAadhaar } from '@/lib/aadhaar-kyc/mapToCitizen'
import type { AadhaarFamilyMember } from '@/lib/aadhaar-kyc/types'

/** One family member from a real getAadhaarDetails lookup — read-only, there's no API to edit these. */
export function FamilyLookupCard({ member }: { member: AadhaarFamilyMember }) {
  const initials = member.name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="flex flex-wrap items-center gap-4 border-b border-border px-5 py-4 last:border-0">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-[13px] font-bold text-brand">
        {initials}
      </span>
      <div className="min-w-0 flex-1">
        <b className="block text-[14.5px] font-semibold text-navy">{member.name}</b>
        <span className="block text-[12.5px] text-muted-foreground">
          {member.age} yrs · {maskAadhaar(member.aadhaarNo)}
        </span>
      </div>
    </div>
  )
}
