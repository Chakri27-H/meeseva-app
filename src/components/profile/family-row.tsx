import { KeyRound, Trash2, Users } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { ageFromDob, LOGIN_AGE, needsOwnLogin, type FamilyMember } from '@/lib/session'

/** One family member, badged by whether the 5-year rule gives them their own login. */
export function FamilyRow({ member, onRemove }: { member: FamilyMember; onRemove: () => void }) {
  const { t } = useLang()
  const age = ageFromDob(member.dob)
  const ownLogin = needsOwnLogin(member.dob)

  return (
    <div className="flex flex-wrap items-center gap-4 border-b border-border px-5 py-4 last:border-0">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-[13px] font-bold text-brand">
        {member.name
          .split(' ')
          .map((w) => w[0])
          .slice(0, 2)
          .join('')
          .toUpperCase()}
      </span>

      <div className="min-w-0 flex-1">
        <b className="block text-[14.5px] font-semibold text-navy">{member.name}</b>
        <span className="block text-[12.5px] text-muted-foreground">
          {t(member.relation)} · {age !== null && age < 1 ? t('fsc.ageUnder1') : t('fsc.age', { n: age ?? 0 })}
          {member.aadhaar ? ` · ${member.aadhaar}` : ''}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span
          title={ownLogin ? t('fsc.ownLoginNote', { n: LOGIN_AGE }) : t('fsc.linkedNote', { n: LOGIN_AGE })}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold ${
            ownLogin ? 'bg-status-available-soft text-status-available' : 'bg-status-partial-soft text-status-partial'
          }`}
        >
          {ownLogin ? <KeyRound className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
          {ownLogin ? t('fsc.ownLogin') : t('fsc.linked')}
        </span>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${t('fsc.remove')} ${member.name}`}
          className="cursor-pointer text-muted-foreground transition-colors hover:text-destructive"
        >
          <Trash2 className="h-4.5 w-4.5" />
        </button>
      </div>
    </div>
  )
}
