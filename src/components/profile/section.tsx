export function Section({
  id,
  icon,
  title,
  children,
  action,
}: {
  id?: string
  icon: React.ReactNode
  title: string
  children: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-32 overflow-hidden rounded-2xl border border-border bg-card">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <h2 className="flex items-center gap-2.5 text-[15px] font-bold text-navy">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-soft text-brand">{icon}</span>
          {title}
        </h2>
        {action}
      </header>
      {children}
    </section>
  )
}
