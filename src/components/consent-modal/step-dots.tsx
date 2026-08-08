export function StepDots({ step }: { step: number }) {
  return (
    <div className="mb-6 flex gap-1.5">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 rounded ${i <= step ? 'bg-orange' : 'bg-border'} transition-colors duration-300`}
        />
      ))}
    </div>
  )
}
