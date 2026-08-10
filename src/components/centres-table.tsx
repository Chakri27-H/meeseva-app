import { ArrowUpDown } from 'lucide-react'
import { CENTRE_COLUMNS, CENTRE_MAX, type CentreColumn, type CentreRow, type CentreTotals } from '@/lib/centres'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

export type SortKey = 'sno' | 'district' | CentreColumn

export function CentresTable({
  rows,
  sort,
  toggleSort,
  totals,
  filtering,
}: {
  rows: CentreRow[]
  sort: { key: SortKey; desc: boolean }
  toggleSort: (key: SortKey) => void
  totals: CentreTotals
  filtering: boolean
}) {
  const { t } = useLang()

  return (
    <Reveal delay={0.1}>
      <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">{t('centres.title')}</caption>
            <thead>
              <tr className="border-b border-border bg-muted/60">
                <th
                  scope="col"
                  className="w-14 px-4 py-3.5 text-[12px] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  {t('centres.col.sno')}
                </th>
                <SortableHeader
                  label={t('centres.col.district')}
                  active={sort.key === 'district'}
                  desc={sort.desc}
                  onClick={() => toggleSort('district')}
                  align="left"
                />
                {CENTRE_COLUMNS.map((c) => (
                  <SortableHeader
                    key={c.key}
                    label={c.label}
                    active={sort.key === c.key}
                    desc={sort.desc}
                    onClick={() => toggleSort(c.key)}
                    align="right"
                  />
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((r) => (
                <tr key={r.district} className="border-b border-border transition-colors last:border-0 hover:bg-brand-soft/50">
                  <td className="px-4 py-3.5 text-[13px] tabular-nums text-muted-foreground">{r.sno}</td>
                  <td className="px-4 py-3.5 text-[14.5px] font-semibold text-navy">{r.district}</td>
                  <Cell value={r.govt} />
                  <Cell value={r.tsts} />
                  <Cell value={r.tsonline} />
                  <Cell value={r.oss} />
                  <td className="px-4 py-3.5 text-right">
                    <span className="text-[14.5px] font-bold tabular-nums text-ink">{r.total}</span>
                    {/* share of the largest district, for scale at a glance */}
                    <span aria-hidden="true" className="mt-1.5 block h-1 w-full overflow-hidden rounded-full bg-muted">
                      <span
                        className="block h-full rounded-full bg-orange"
                        style={{ width: `${Math.round((r.total / CENTRE_MAX) * 100)}%` }}
                      />
                    </span>
                  </td>
                </tr>
              ))}

              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    {t('centres.noMatch')}
                  </td>
                </tr>
              )}
            </tbody>

            {rows.length > 0 && (
              <tfoot>
                <tr className="border-t-2 border-border bg-muted/60">
                  <td className="px-4 py-4" />
                  <td className="px-4 py-4 text-[13px] font-bold uppercase tracking-wider text-navy">
                    {filtering ? t('centres.subtotal') : t('centres.total')}
                  </td>
                  <FootCell value={totals.govt} />
                  <FootCell value={totals.tsts} />
                  <FootCell value={totals.tsonline} />
                  <FootCell value={totals.oss} />
                  <FootCell value={totals.total} strong />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </Reveal>
  )
}

function SortableHeader({
  label,
  active,
  desc,
  onClick,
  align,
}: {
  label: string
  active: boolean
  desc: boolean
  onClick: () => void
  align: 'left' | 'right'
}) {
  return (
    <th
      scope="col"
      aria-sort={active ? (desc ? 'descending' : 'ascending') : 'none'}
      className={cn('px-4 py-3.5', align === 'right' && 'text-right')}
    >
      <button
        type="button"
        onClick={onClick}
        className={cn(
          'inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer hover:text-brand',
          align === 'right' && 'flex-row-reverse',
          active ? 'text-brand' : 'text-muted-foreground',
        )}
      >
        {label}
        <ArrowUpDown className={cn('h-3.5 w-3.5', active ? 'opacity-100' : 'opacity-40')} />
      </button>
    </th>
  )
}

function Cell({ value }: { value: number }) {
  return (
    <td
      className={cn(
        'px-4 py-3.5 text-right text-[14px] tabular-nums',
        value === 0 ? 'text-muted-foreground/50' : 'text-ink',
      )}
    >
      {value}
    </td>
  )
}

function FootCell({ value, strong = false }: { value: number; strong?: boolean }) {
  return (
    <td
      className={cn(
        'px-4 py-4 text-right tabular-nums',
        strong ? 'text-[15px] font-extrabold text-brand' : 'text-[14px] font-bold text-navy',
      )}
    >
      {value.toLocaleString('en-IN')}
    </td>
  )
}
