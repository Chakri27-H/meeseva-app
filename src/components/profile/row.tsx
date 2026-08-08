export function Row({ label, value, tag }: { label: string; value: string; tag?: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-2 border-b border-border px-5 py-3.5 text-[13.5px] last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <b className="text-right font-medium text-ink">
        {value}
        {tag && <span className="ml-1.5 text-[11px] font-semibold text-status-available">{tag}</span>}
      </b>
    </div>
  )
}
