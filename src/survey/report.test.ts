import { describe, expect, it } from "vitest"
import { SURVEY_BANK } from "@/survey/bank"
import { computeDimensionScores, scoreAnswer } from "@/survey/scoring"
import { generateReport } from "@/survey/report"
import type { Likert } from "@/survey/types"

function makeAnswers(defaultValue: Likert = 3) {
  return SURVEY_BANK.items.reduce(
    (acc, it) => {
      acc[it.id] = defaultValue
      return acc
    },
    {} as Record<string, Likert>,
  )
}

describe("survey scoring", () => {
  it("reverses answers when item.reverse is true", () => {
    const item = SURVEY_BANK.items.find((i) => i.id === "q1")!
    expect(item.reverse).toBe(true)
    expect(scoreAnswer(item, 5)).toBe(1)
    expect(scoreAnswer(item, 1)).toBe(5)
  })

  it("computes dimension scores within 0..100", () => {
    const answers = makeAnswers(3)
    const scores = computeDimensionScores(answers, SURVEY_BANK)
    for (const s of scores) {
      expect(s.normalized0to100).toBeGreaterThanOrEqual(0)
      expect(s.normalized0to100).toBeLessThanOrEqual(100)
    }
  })

  it("treats answer value 1 as a valid response", () => {
    const answers = makeAnswers(1)
    const scores = computeDimensionScores(answers, SURVEY_BANK)
    const rs = scores.find((s) => s.key === "relationship_satisfaction")!
    expect(rs.normalized0to100).toBe(50)
  })
})

describe("report generation", () => {
  it("creates risk flags for high-risk items", () => {
    const answers = makeAnswers(3)
    answers["q35"] = 5
    const report = generateReport(answers)
    expect(report.riskFlags.join("\n")).toMatch("报复/冷暴力")
  })

  it("adds per-dimension signal text to summaries", () => {
    const answers = makeAnswers(1)
    const report = generateReport(answers)
    expect(report.insightsByDimension.relationship_satisfaction.summary).toMatch("高信号")
  })
})
