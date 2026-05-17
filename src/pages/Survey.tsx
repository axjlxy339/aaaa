import { ArrowLeft, ArrowRight, ListChecks } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import LikertScale from "@/components/LikertScale"
import ProgressLine from "@/components/ProgressLine"
import { QUESTION_ORDER, SURVEY_BANK } from "@/survey/bank"
import { generateReport } from "@/survey/report"
import type { Likert, SurveyItem } from "@/survey/types"
import { useSurveyStore } from "@/survey/store"

export default function Survey() {
  const navigate = useNavigate()
  const hydrate = useSurveyStore((s) => s.hydrate)
  const sheet = useSurveyStore((s) => s.sheet)
  const cursorIndex = useSurveyStore((s) => s.cursorIndex)
  const setCursorIndex = useSurveyStore((s) => s.setCursorIndex)
  const setAnswer = useSurveyStore((s) => s.setAnswer)
  const setFinished = useSurveyStore((s) => s.setFinished)
  const setReport = useSurveyStore((s) => s.setReport)

  const [listOpen, setListOpen] = useState(false)

  useEffect(() => {
    hydrate()
  }, [hydrate])

  const itemsById = useMemo(() => {
    const map = new Map<string, SurveyItem>()
    for (const it of SURVEY_BANK.items) map.set(it.id, it)
    return map
  }, [])

  const sectionByItemId = useMemo(() => {
    const map = new Map<string, { id: string; title: string; indexInSection: number; count: number }>()
    for (const sec of SURVEY_BANK.sections) {
      sec.itemIds.forEach((id, idx) => map.set(id, { id: sec.id, title: sec.title, indexInSection: idx, count: sec.itemIds.length }))
    }
    return map
  }, [])

  const total = QUESTION_ORDER.length
  const index = Math.max(0, Math.min(total - 1, cursorIndex))
  const itemId = QUESTION_ORDER[index]
  const item = itemsById.get(itemId)
  const currentValue = sheet.answers[itemId]

  const answeredCount = useMemo(() => Object.keys(sheet.answers).length, [sheet.answers])
  const missingIds = useMemo(() => QUESTION_ORDER.filter((id) => sheet.answers[id] == null), [sheet.answers])
  const progress = (index + 1) / total
  const secInfo = item ? sectionByItemId.get(item.id) : undefined

  if (!item) return null

  const goPrev = () => setCursorIndex(index - 1)
  const goNext = () => setCursorIndex(index + 1)

  const onChange = (v: Likert) => {
    setAnswer(item.id, v)
  }

  const canPrev = index > 0
  const isLast = index === total - 1
  const canNext = currentValue != null && !isLast
  const canSubmit = currentValue != null && isLast && missingIds.length === 0

  return (
    <div className="min-h-dvh bg-[color:var(--paper)] text-[color:var(--ink)]">
      <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm font-medium transition hover:bg-white/80"
          >
            <ArrowLeft className="h-4 w-4" />
            返回
          </button>

          <button
            type="button"
            onClick={() => setListOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm font-medium transition hover:bg-white/80"
          >
            <ListChecks className="h-4 w-4" />
            题目列表
          </button>
        </div>

        <div className="mt-4 rounded-3xl border border-[color:var(--line)] bg-[color:var(--paper-elev)] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <div className="text-xs text-[color:var(--muted)]">
                {secInfo ? `${secInfo.title} · ${secInfo.indexInSection + 1}/${secInfo.count}` : "问卷"}
              </div>
              <div className="mt-1 text-sm text-[color:var(--muted)]">
                第 {index + 1} / {total} 题 · 已作答 {answeredCount} 题
              </div>
            </div>
            <div className="w-full md:w-[340px]">
              <ProgressLine value={progress} />
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_320px]">
            <div className="rounded-2xl border border-[color:var(--line)] bg-white/55 p-6">
              <div className="text-lg font-semibold leading-snug">{item.prompt}</div>
              <div className="mt-4">
                <LikertScale value={currentValue} onChange={onChange} labels={SURVEY_BANK.scale.labels} />
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={!canPrev}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm font-medium transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  上一题
                </button>

                {isLast ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (missingIds.length > 0) {
                        const firstMissing = missingIds[0]
                        const idx = QUESTION_ORDER.indexOf(firstMissing)
                        if (idx >= 0) setCursorIndex(idx)
                        setListOpen(true)
                        return
                      }
                      setFinished()
                      setReport(generateReport(sheet.answers))
                      navigate("/report")
                    }}
                    disabled={missingIds.length > 0 ? false : !canSubmit}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--ink)] px-5 py-2.5 text-sm font-semibold text-[color:var(--paper)] shadow-[0_12px_30px_rgba(18,24,22,0.25)] transition hover:translate-y-[-1px] hover:shadow-[0_18px_40px_rgba(18,24,22,0.28)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                  >
                    {missingIds.length > 0 ? `还有 ${missingIds.length} 题未答` : "生成报告"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!canNext}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--ink)] px-5 py-2.5 text-sm font-semibold text-[color:var(--paper)] shadow-[0_12px_30px_rgba(18,24,22,0.25)] transition hover:translate-y-[-1px] hover:shadow-[0_18px_40px_rgba(18,24,22,0.28)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                  >
                    下一题
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[color:var(--line)] bg-white/55 p-6">
              <div className="text-sm font-semibold">作答提示</div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[color:var(--muted)]">
                <li>请以“最近两周/最近一个月的你”为参照作答。</li>
                <li>如果你犹豫，优先选择更贴近你当下反应的选项。</li>
                <li>这不是考试，没有正确答案；诚实比“好看”更有价值。</li>
              </ul>
              <div className="mt-5 rounded-2xl border border-[color:var(--line)] bg-[color:var(--paper)] p-4 text-xs leading-relaxed text-[color:var(--muted)]">
                1=非常不同意 · 3=不确定 · 5=非常同意
              </div>
            </div>
          </div>
        </div>

        {listOpen ? (
          <QuestionListModal
            onClose={() => setListOpen(false)}
            currentId={itemId}
            answers={sheet.answers}
            missingCount={missingIds.length}
            onJump={(id) => {
              const idx = QUESTION_ORDER.indexOf(id)
              if (idx >= 0) setCursorIndex(idx)
              setListOpen(false)
            }}
          />
        ) : null}
      </div>
    </div>
  )
}

function QuestionListModal({
  onClose,
  currentId,
  answers,
  missingCount,
  onJump,
}: {
  onClose: () => void
  currentId: string
  answers: Record<string, Likert>
  missingCount: number
  onJump: (id: string) => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 md:items-center">
      <button type="button" className="absolute inset-0" onClick={onClose} aria-label="关闭" />
      <div className="relative w-full max-w-[980px] overflow-hidden rounded-3xl border border-[color:var(--line)] bg-[color:var(--paper-elev)] shadow-[0_30px_120px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between border-b border-[color:var(--line)] px-6 py-4">
          <div className="text-sm font-semibold">题目列表</div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[color:var(--line)] bg-white/55 px-3 py-1.5 text-xs font-medium transition hover:bg-white/80"
          >
            关闭
          </button>
        </div>

        <div className="max-h-[70vh] overflow-auto p-6">
          {missingCount > 0 ? (
            <div className="mb-4 rounded-2xl border border-[color:var(--line)] bg-white/70 p-4 text-sm text-[color:var(--muted)]">
              你还有 <span className="font-semibold text-[color:var(--ink)]">{missingCount}</span> 题未作答。点击未答题号跳转补全后再生成报告。
            </div>
          ) : null}
          <div className="grid gap-4 md:grid-cols-2">
            {SURVEY_BANK.sections.map((sec) => (
              <div key={sec.id} className="rounded-2xl border border-[color:var(--line)] bg-white/55 p-4">
                <div className="text-sm font-semibold">{sec.title}</div>
                <div className="mt-3 grid grid-cols-6 gap-2">
                  {sec.itemIds.map((id) => {
                    const answered = answers[id] != null
                    const isCurrent = id === currentId
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onJump(id)}
                        className={[
                          "h-9 rounded-xl border text-xs font-semibold transition",
                          answered ? "bg-[color:var(--paper)]" : "bg-white/40 text-[color:var(--accent)]",
                          isCurrent ? "border-[color:var(--ink)]" : "border-[color:var(--line)] hover:bg-white/70",
                        ].join(" ")}
                        title={answered ? "已作答" : "未作答"}
                      >
                        {id.replace("q", "")}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
