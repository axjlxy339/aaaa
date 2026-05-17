import { cn } from "@/lib/utils"
import type { Likert } from "@/survey/types"

const OPTIONS: { value: Likert; short: string }[] = [
  { value: 1, short: "1" },
  { value: 2, short: "2" },
  { value: 3, short: "3" },
  { value: 4, short: "4" },
  { value: 5, short: "5" },
]

export default function LikertScale({
  value,
  onChange,
  labels,
}: {
  value?: Likert
  onChange: (v: Likert) => void
  labels: Record<Likert, string>
}) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            "group relative rounded-2xl border px-3 py-3 text-left transition",
            "border-[color:var(--line)] bg-white/55 hover:bg-white/80",
            value === o.value
              ? "border-[color:var(--ink)] bg-[color:var(--paper)] shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              : "",
          )}
          aria-pressed={value === o.value}
        >
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-sm font-semibold text-[color:var(--ink)]">{o.short}</div>
            <div
              className={cn(
                "h-2.5 w-2.5 rounded-full border transition",
                value === o.value ? "border-[color:var(--ink)] bg-[color:var(--accent)]" : "border-[color:var(--line)]",
              )}
            />
          </div>
          <div className="mt-2 text-xs leading-snug text-[color:var(--muted)]">{labels[o.value]}</div>
        </button>
      ))}
    </div>
  )
}
