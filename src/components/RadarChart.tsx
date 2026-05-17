import { DIMENSIONS } from "@/survey/scoring"
import type { DimensionKey, DimensionScore } from "@/survey/types"

const SHORT: Record<DimensionKey, string> = DIMENSIONS.reduce(
  (acc, d) => {
    acc[d.key] = d.shortTitle
    return acc
  },
  {} as Record<DimensionKey, string>,
)

function polar(cx: number, cy: number, r: number, angle: number) {
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
}

function pointsToPath(points: { x: number; y: number }[]) {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ") + " Z"
}

export default function RadarChart({ scores }: { scores: DimensionScore[] }) {
  const n = DIMENSIONS.length
  const cx = 120
  const cy = 120
  const r = 84

  const scoreByKey = scores.reduce(
    (acc, s) => {
      acc[s.key] = s.normalized0to100
      return acc
    },
    {} as Record<DimensionKey, number>,
  )

  const angles = DIMENSIONS.map((_, i) => (Math.PI * 2 * i) / n - Math.PI / 2)
  const polygon = DIMENSIONS.map((d, i) => {
    const v = Math.max(0, Math.min(100, scoreByKey[d.key] ?? 0))
    const pr = (v / 100) * r
    return polar(cx, cy, pr, angles[i])
  })

  const gridLevels = [20, 40, 60, 80, 100]

  return (
    <svg viewBox="0 0 240 240" className="h-[260px] w-full" role="img" aria-label="维度雷达图">
      <defs>
        <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(198 121 84 / 0.34)" />
          <stop offset="100%" stopColor="rgb(34 94 75 / 0.22)" />
        </linearGradient>
      </defs>

      {gridLevels.map((lv) => {
        const pr = (lv / 100) * r
        const pts = angles.map((a) => polar(cx, cy, pr, a))
        return (
          <path
            key={lv}
            d={pointsToPath(pts)}
            fill="none"
            stroke="rgb(24 34 30 / 0.12)"
            strokeWidth="1"
          />
        )
      })}

      {angles.map((a, i) => {
        const p = polar(cx, cy, r, a)
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgb(24 34 30 / 0.12)" strokeWidth="1" />
      })}

      <path d={pointsToPath(polygon)} fill="url(#radarFill)" stroke="rgb(24 34 30 / 0.45)" strokeWidth="1.5" />

      {polygon.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2.4" fill="rgb(24 34 30 / 0.75)" />
      ))}

      {angles.map((a, i) => {
        const labelP = polar(cx, cy, r + 20, a)
        const d = DIMENSIONS[i]
        const anchor = labelP.x < cx - 12 ? "end" : labelP.x > cx + 12 ? "start" : "middle"
        return (
          <text
            key={d.key}
            x={labelP.x}
            y={labelP.y}
            textAnchor={anchor}
            dominantBaseline="middle"
            fontSize="10"
            fill="rgb(24 34 30 / 0.76)"
          >
            {SHORT[d.key]}
          </text>
        )
      })}
    </svg>
  )
}

