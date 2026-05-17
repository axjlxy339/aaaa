export default function ProgressLine({ value }: { value: number }) {
  const v = Math.max(0, Math.min(1, value))
  return (
    <div className="h-2 w-full overflow-hidden rounded-full border border-[color:var(--line)] bg-white/55">
      <div
        className="h-full bg-[color:var(--accent)] transition-[width] duration-300"
        style={{ width: `${Math.round(v * 100)}%` }}
      />
    </div>
  )
}
