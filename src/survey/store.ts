import { create } from "zustand"
import { SURVEY_BANK } from "@/survey/bank"
import type { Likert, SurveyAnswerSheet, SurveyReport } from "@/survey/types"
import { generateReport } from "@/survey/report"
import { loadJson, removeKey, saveJson } from "@/utils/storage"

const ANSWER_KEY = "emo_survey_answerSheet_v1"
const REPORT_KEY = "emo_survey_report_v1"

interface SurveyState {
  sheet: SurveyAnswerSheet
  report: SurveyReport | null
  cursorIndex: number
  setCursorIndex: (index: number) => void
  setAnswer: (itemId: string, value: Likert) => void
  setFinished: () => void
  setReport: (report: SurveyReport | null) => void
  loadDemo: () => void
  hydrate: () => void
  resetAll: () => void
}

function newSheet(): SurveyAnswerSheet {
  return {
    bankVersion: SURVEY_BANK.version,
    startedAt: new Date().toISOString(),
    answers: {},
  }
}

export const useSurveyStore = create<SurveyState>((set, get) => ({
  sheet: newSheet(),
  report: null,
  cursorIndex: 0,
  setCursorIndex: (index) => set({ cursorIndex: Math.max(0, index) }),
  setAnswer: (itemId, value) => {
    const next: SurveyAnswerSheet = {
      ...get().sheet,
      answers: { ...get().sheet.answers, [itemId]: value },
    }
    set({ sheet: next, report: null })
    saveJson(ANSWER_KEY, next)
    removeKey(REPORT_KEY)
  },
  setFinished: () => {
    const next: SurveyAnswerSheet = {
      ...get().sheet,
      finishedAt: new Date().toISOString(),
    }
    set({ sheet: next })
    saveJson(ANSWER_KEY, next)
  },
  setReport: (report) => {
    set({ report })
    if (report) saveJson(REPORT_KEY, report)
    else removeKey(REPORT_KEY)
  },
  loadDemo: () => {
    const answers = SURVEY_BANK.items.reduce(
      (acc, it) => {
        acc[it.id] = 3 as Likert
        return acc
      },
      {} as Record<string, Likert>,
    )
    answers["q14"] = 4
    answers["q16"] = 4
    answers["q27"] = 4
    answers["q31"] = 4
    answers["q32"] = 4
    answers["q34"] = 4
    answers["q37"] = 4
    answers["q42"] = 4

    const now = new Date().toISOString()
    const sheet: SurveyAnswerSheet = {
      bankVersion: SURVEY_BANK.version,
      startedAt: now,
      finishedAt: now,
      answers,
    }
    const report = generateReport(answers)

    set({ sheet, report, cursorIndex: 0 })
    saveJson(ANSWER_KEY, sheet)
    saveJson(REPORT_KEY, report)
  },
  hydrate: () => {
    const sheet = loadJson<SurveyAnswerSheet>(ANSWER_KEY)
    const report = loadJson<SurveyReport>(REPORT_KEY)
    set({
      sheet:
        sheet && sheet.bankVersion === SURVEY_BANK.version
          ? sheet
          : newSheet(),
      report: report && report.bankVersion === SURVEY_BANK.version ? report : null,
    })
  },
  resetAll: () => {
    removeKey(ANSWER_KEY)
    removeKey(REPORT_KEY)
    set({ sheet: newSheet(), report: null, cursorIndex: 0 })
  },
}))

export function getSurveyStorageKeys() {
  return { ANSWER_KEY, REPORT_KEY }
}
