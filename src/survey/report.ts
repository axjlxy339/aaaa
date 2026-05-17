import { SURVEY_BANK } from "@/survey/bank"
import { insightForDimension } from "@/survey/insights"
import { computeDimensionScores, isAnswerSheetComplete, scoreAnswer } from "@/survey/scoring"
import type { DimensionKey, Likert, SurveyReport } from "@/survey/types"

const HIGH_RISK_ITEM_IDS = new Set(["q25", "q35"])

function shortenPrompt(prompt: string, maxLen = 18) {
  return prompt.length > maxLen ? `${prompt.slice(0, maxLen)}…` : prompt
}

function buildDimensionSignalText(key: DimensionKey, answers: Record<string, Likert>): string {
  const signals: Array<{ prompt: string; answer: Likert; scored: number }> = []
  for (const item of SURVEY_BANK.items) {
    if (item.dimension !== key) continue
    const a = answers[item.id]
    if (a == null) continue
    signals.push({ prompt: item.prompt, answer: a, scored: scoreAnswer(item, a) })
  }
  if (!signals.length) return ""

  const high = [...signals]
    .sort((a, b) => b.scored - a.scored)
    .filter((s) => s.scored >= 4)
    .slice(0, 2)
  const low = [...signals]
    .sort((a, b) => a.scored - b.scored)
    .filter((s) => s.scored <= 2)
    .slice(0, 1)

  const parts: string[] = []
  if (high.length) {
    parts.push(`高信号：${high.map((s) => `“${shortenPrompt(s.prompt)}”（${SURVEY_BANK.scale.labels[s.answer]}）`).join("、")}`)
  }
  if (low.length) {
    parts.push(`相对稳定：${low.map((s) => `“${shortenPrompt(s.prompt)}”（${SURVEY_BANK.scale.labels[s.answer]}）`).join("、")}`)
  }
  if (!parts.length) return ""
  return `（${parts.join("；")}）`
}

export function generateReport(answers: Record<string, Likert>): SurveyReport {
  if (!isAnswerSheetComplete(answers, SURVEY_BANK)) {
    throw new Error("Answer sheet is not complete")
  }

  const scores = computeDimensionScores(answers, SURVEY_BANK)
  const sortedByConcern = [...scores].sort((a, b) => b.normalized0to100 - a.normalized0to100)
  const sortedByResource = [...scores].sort((a, b) => a.normalized0to100 - b.normalized0to100)

  const riskFlags: string[] = []
  for (const item of SURVEY_BANK.items) {
    const a = answers[item.id]
    if (a == null) continue
    if (HIGH_RISK_ITEM_IDS.has(item.id) && a === 5) {
      if (item.id === "q25") riskFlags.push("出现“断联/拉黑/分手”作为结束压力的强烈冲动，建议优先做情绪止血与延迟决定。")
      if (item.id === "q35") riskFlags.push("出现“报复/冷暴力”倾向，建议优先建立止损协议，避免进一步破坏信任与安全感。")
    }
  }

  const mood = scores.find((s) => s.key === "mood_anxiety")
  if (mood && mood.normalized0to100 >= 80) {
    riskFlags.push("低落/焦虑线索较高，建议优先关注睡眠、精力与功能受损情况，必要时寻求专业帮助（本系统不做诊断）。")
  }

  const insightsByDimension = scores.reduce((acc, s) => {
    const base = insightForDimension(s.key, s.level)
    const signalText = buildDimensionSignalText(s.key, answers)
    acc[s.key] = signalText ? { ...base, summary: `${base.summary}${signalText}` } : base
    return acc
  }, {} as Record<DimensionKey, SurveyReport["insightsByDimension"][DimensionKey]>)

  return {
    createdAt: new Date().toISOString(),
    bankVersion: SURVEY_BANK.version,
    scores,
    topConcerns: sortedByConcern.slice(0, 3),
    topResources: sortedByResource.slice(0, 2),
    riskFlags,
    insightsByDimension,
    rawAnswers: answers,
  }
}

export function formatScore(n: number): string {
  return `${Math.round(n)}`
}

export function buildTextReport(report: SurveyReport): string {
  const lines: string[] = []

  lines.push("【情感心理调查报告】")
  lines.push(`生成时间：${new Date(report.createdAt).toLocaleString()}`)
  lines.push("")

  lines.push("一、概览")
  lines.push(
    `- 当前最突出议题：${report.topConcerns
      .map((s) => `${DIM_TITLE[s.key]}（${formatScore(s.normalized0to100)}/100，${s.level}）`)
      .join("、")}`,
  )
  lines.push(
    `- 相对优势资源：${report.topResources
      .map((s) => `${DIM_TITLE[s.key]}（${formatScore(s.normalized0to100)}/100，${s.level}）`)
      .join("、")}`,
  )
  if (report.riskFlags.length) {
    lines.push("- 风险提示：")
    for (const r of report.riskFlags) lines.push(`  - ${r}`)
  } else {
    lines.push("- 风险提示：未发现显著高风险信号（仍建议以现实情况为准）。")
  }
  lines.push("")

  lines.push("二、维度得分")
  for (const s of report.scores) {
    lines.push(`- ${DIM_TITLE[s.key]}：${formatScore(s.normalized0to100)}/100（${s.level}）`)
  }
  lines.push("")

  lines.push("三、分维度解读与开导切入")
  for (const s of report.scores) {
    const ins = report.insightsByDimension[s.key]
    lines.push(`【${DIM_TITLE[s.key]}｜${ins.title}】`)
    lines.push(ins.summary)
    lines.push("咨询师切入问题：")
    for (const p of ins.therapistPrompts) lines.push(`- ${p}`)
    lines.push("来访者可执行动作（优先级从上到下）：")
    for (const a of ins.immediateActions) lines.push(`- ${a}`)
    lines.push("沟通句式（可直接使用）：")
    for (const c of ins.communicationScripts) lines.push(`- ${c}`)
    lines.push("")
  }

  lines.push("四、重要说明")
  lines.push("- 本报告为自评量表的结构化提示，不替代心理治疗或医学诊断。")
  lines.push("- 若出现强烈绝望、失控冲动或安全风险，请优先寻求专业帮助与线下支持。")

  return lines.join("\n")
}

const DIM_TITLE: Record<DimensionKey, string> = {
  relationship_satisfaction: "关系满意度与需求落差",
  communication_conflict: "沟通与冲突方式",
  attachment_anxiety: "依恋焦虑（安全感）",
  attachment_avoidance: "依恋回避（亲密距离）",
  trust_jealousy: "信任与嫉妒",
  emotion_regulation: "情绪调节与冲动",
  self_worth: "自我价值与关系自尊",
  mood_anxiety: "低落/焦虑线索（轻筛）",
}
