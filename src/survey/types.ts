export type Likert = 1 | 2 | 3 | 4 | 5

export type DimensionKey =
  | "relationship_satisfaction"
  | "communication_conflict"
  | "attachment_anxiety"
  | "attachment_avoidance"
  | "trust_jealousy"
  | "emotion_regulation"
  | "self_worth"
  | "mood_anxiety"

export interface SurveyItem {
  id: string
  dimension: DimensionKey
  prompt: string
  reverse?: boolean
  risk?: "high" | "medium"
}

export interface SurveySection {
  id: string
  title: string
  description?: string
  itemIds: string[]
}

export interface SurveyBank {
  version: string
  scale: {
    min: Likert
    max: Likert
    labels: Record<Likert, string>
  }
  sections: SurveySection[]
  items: SurveyItem[]
}

export interface SurveyAnswerSheet {
  bankVersion: string
  startedAt: string
  finishedAt?: string
  answers: Record<string, Likert>
}

export interface DimensionMeta {
  key: DimensionKey
  title: string
  shortTitle: string
}

export interface DimensionScore {
  key: DimensionKey
  rawMean: number
  normalized0to100: number
  level: "低" | "中" | "高"
}

export interface ReportInsight {
  title: string
  summary: string
  therapistPrompts: string[]
  immediateActions: string[]
  communicationScripts: string[]
}

export interface SurveyReport {
  createdAt: string
  bankVersion: string
  scores: DimensionScore[]
  topConcerns: DimensionScore[]
  topResources: DimensionScore[]
  riskFlags: string[]
  insightsByDimension: Record<DimensionKey, ReportInsight>
  rawAnswers: Record<string, Likert>
}
