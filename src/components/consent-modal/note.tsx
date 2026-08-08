export function Note({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <div className="mt-4 flex gap-2.5 rounded-lg border border-orange/25 bg-orange-soft px-4 py-3.5 text-[12.8px] leading-relaxed text-[#9a3c1c]">
      {icon}
      <span>{children}</span>
    </div>
  )
}
