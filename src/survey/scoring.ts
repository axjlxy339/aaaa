import { SURVEY_BANK } from "@/survey/bank"
import type { DimensionKey, DimensionMeta, DimensionScore, Likert, SurveyItem } from "@/survey/types"

export const DIMENSIONS: DimensionMeta[] = [
  { key: "relationship_satisfaction", title: "关系满意度与需求落差", shortTitle: "需求落差" },
  { key: "communication_conflict", title: "沟通与冲突方式", shortTitle: "冲突方式" },
  { key: "attachment_anxiety", title: "依恋焦虑（安全感）", shortTitle: "焦虑依恋" },
  { key: "attachment_avoidance", title: "依恋回避（亲密距离）", shortTitle: "回避依恋" },
  { key: "trust_jealousy", title: "信任与嫉妒", shortTitle: "信任/嫉妒" },
  { key: "emotion_regulation", title: "情绪调节与冲动", shortTitle: "情绪失控" },
  { key: "self_worth", title: "自我价值与关系自尊", shortTitle: "自我价值" },
  { key: "mood_anxiety", title: "低落/焦虑线索（轻筛）", shortTitle: "低落/焦虑" },
]

export function scoreAnswer(item: SurveyItem, answer: Likert): number {
  if (item.reverse) return 6 - answer
  return answer
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0
  return values.reduce((a, b) => a + b, 0) / values.length
}

export function normalize0to100(rawMean: number): number {
  const normalized = ((rawMean - 1) / 4) * 100
  return Math.max(0, Math.min(100, normalized))
}

export function levelFromNormalized(n: number): DimensionScore["level"] {
  if (n <= 33) return "低"
  if (n <= 66) return "中"
  return "高"
}

export function computeDimensionScores(
  answers: Record<string, Likert>,
  bank = SURVEY_BANK,
): DimensionScore[] {
  const itemsByDim = new Map<DimensionKey, SurveyItem[]>()
  for (const d of DIMENSIONS) itemsByDim.set(d.key, [])
  for (const item of bank.items) {
    const arr = itemsByDim.get(item.dimension)
    if (arr) arr.push(item)
  }

  const scores: DimensionScore[] = []
  for (const dim of DIMENSIONS) {
    const items = itemsByDim.get(dim.key) ?? []
    const values: number[] = []
    for (const item of items) {
      const a = answers[item.id]
      if (a == null) continue
      values.push(scoreAnswer(item, a))
    }
    const rawMean = mean(values)
    const normalized0to100 = Math.round(normalize0to100(rawMean))
    scores.push({
      key: dim.key,
      rawMean,
      normalized0to100,
      level: levelFromNormalized(normalized0to100),
    })
  }
  return scores
}

export function isAnswerSheetComplete(answers: Record<string, Likert>, bank = SURVEY_BANK): boolean {
  return bank.items.every((it) => answers[it.id] != null)
}
