import { cn } from "@/lib/utils"
import { DIMENSIONS } from "@/survey/scoring"
import type { DimensionKey, DimensionScore } from "@/survey/types"

const TITLE: Record<DimensionKey, string> = DIMENSIONS.reduce(
  (acc, d) => {
    acc[d.key] = d.title
    return acc
  },
  {} as Record<DimensionKey, string>,
)

export default function ScoreBars({ scores }: { scores: DimensionScore[] }) {
  const sorted = [...scores].sort((a, b) => b.normalized0to100 - a.normalized0to100)
  return (
    <div className="space-y-3">
      {sorted.map((s) => (
        <div key={s.key} className="rounded-2xl border border-[color:var(--line)] bg-white/55 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{TITLE[s.key]}</div>
              <div className="mt-0.5 text-xs text-[color:var(--muted)]">等级：{s.level}</div>
            </div>
            <div className="shrink-0 text-sm font-semibold tabular-nums">{s.normalized0to100}/100</div>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full border border-[color:var(--line)] bg-white/60">
            <div
              className={cn("h-full transition-[width] duration-500", s.level === "高" ? "bg-[color:var(--accent)]" : "bg-[color:var(--accent-2)]")}
              style={{ width: `${s.normalized0to100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
