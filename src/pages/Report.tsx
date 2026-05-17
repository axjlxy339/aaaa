import { ArrowLeft, AlertTriangle, Sparkles } from "lucide-react"
import { useEffect, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import RadarChart from "@/components/RadarChart"
import ReportActions from "@/components/ReportActions"
import ScoreBars from "@/components/ScoreBars"
import { SURVEY_BANK } from "@/survey/bank"
import { isAnswerSheetComplete } from "@/survey/scoring"
import { generateReport } from "@/survey/report"
import { useSurveyStore } from "@/survey/store"

export default function Report() {
  const navigate = useNavigate()
  const hydrate = useSurveyStore((s) => s.hydrate)
  const sheet = useSurveyStore((s) => s.sheet)
  const report = useSurveyStore((s) => s.report)
  const setReport = useSurveyStore((s) => s.setReport)

  useEffect(() => {
    hydrate()
  }, [hydrate])

  const complete = useMemo(() => isAnswerSheetComplete(sheet.answers, SURVEY_BANK), [sheet.answers])

  useEffect(() => {
    if (report) return
    if (!complete) return
    try {
      const r = generateReport(sheet.answers)
      setReport(r)
    } catch {
      return
    }
  }, [complete, report, setReport, sheet.answers])

  useEffect(() => {
    if (report) return
    if (!complete) navigate("/survey", { replace: true })
  }, [complete, navigate, report])

  if (!report) return null

  return (
    <div className="min-h-dvh bg-[color:var(--paper)] text-[color:var(--ink)]">
      <div className="mx-auto w-full max-w-[1100px] px-6 py-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm font-medium transition hover:bg-white/80"
          >
            <ArrowLeft className="h-4 w-4" />
            返回开始页
          </button>
          <ReportActions report={report} />
        </div>

        <div className="mt-4 rounded-3xl border border-[color:var(--line)] bg-[color:var(--paper-elev)] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0">
              <h1 className="font-[var(--font-display)] text-2xl tracking-tight">情感心理调查报告</h1>
              <div className="mt-2 text-sm text-[color:var(--muted)]">
                生成时间：{new Date(report.createdAt).toLocaleString()} · 题量：{SURVEY_BANK.items.length}
              </div>
            </div>
            <div className="rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-3 text-xs leading-relaxed text-[color:var(--muted)] md:max-w-[420px] print:max-w-none">
              本报告为自评量表的结构化提示，用于开导与沟通辅助，不替代心理治疗或医学诊断。
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-[360px_1fr]">
            <div className="rounded-2xl border border-[color:var(--line)] bg-white/55 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="h-4 w-4 text-[color:var(--accent)]" />
                概览
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed">
                <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--paper)] p-4">
                  <div className="text-xs font-semibold text-[color:var(--muted)]">当前最突出议题</div>
                  <div className="mt-2">
                    {report.topConcerns.map((c) => (
                      <div key={c.key} className="mt-1 flex items-baseline justify-between gap-3">
                        <div className="min-w-0 truncate">{titleOf(c.key)}</div>
                        <div className="shrink-0 font-semibold tabular-nums">{c.normalized0to100}/100</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--paper)] p-4">
                  <div className="text-xs font-semibold text-[color:var(--muted)]">相对优势资源</div>
                  <div className="mt-2">
                    {report.topResources.map((c) => (
                      <div key={c.key} className="mt-1 flex items-baseline justify-between gap-3">
                        <div className="min-w-0 truncate">{titleOf(c.key)}</div>
                        <div className="shrink-0 font-semibold tabular-nums">{c.normalized0to100}/100</div>
                      </div>
                    ))}
                  </div>
                </div>

                {report.riskFlags.length ? (
                  <div className="rounded-2xl border border-[color:var(--line)] bg-white/65 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <AlertTriangle className="h-4 w-4 text-[color:var(--accent)]" />
                      风险提示
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[color:var(--muted)]">
                      {report.riskFlags.map((r, idx) => (
                        <li key={idx}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="grid gap-6">
              <div className="rounded-2xl border border-[color:var(--line)] bg-white/55 p-5">
                <div className="text-sm font-semibold">维度雷达图</div>
                <div className="mt-4">
                  <RadarChart scores={report.scores} />
                </div>
              </div>
              <div className="rounded-2xl border border-[color:var(--line)] bg-white/55 p-5">
                <div className="text-sm font-semibold">维度得分</div>
                <div className="mt-4">
                  <ScoreBars scores={report.scores} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-[color:var(--line)] bg-white/55 p-6">
            <div className="text-sm font-semibold">分维度解读与开导切入</div>
            <div className="mt-5 space-y-4">
              {report.scores.map((s) => {
                const ins = report.insightsByDimension[s.key]
                return (
                  <div key={s.key} className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--paper)] p-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <div className="text-base font-semibold">
                        {titleOf(s.key)} · {ins.title}
                      </div>
                      <div className="text-sm font-semibold tabular-nums text-[color:var(--muted)]">
                        {s.normalized0to100}/100（{s.level}）
                      </div>
                    </div>
                    <div className="mt-3 text-sm leading-relaxed text-[color:var(--muted)]">{ins.summary}</div>

                    <div className="mt-4 grid gap-4 md:grid-cols-3">
                      <Block title="咨询师切入问题" items={ins.therapistPrompts} />
                      <Block title="可执行动作" items={ins.immediateActions} />
                      <Block title="沟通句式" items={ins.communicationScripts} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-6 text-xs leading-relaxed text-[color:var(--muted)]">
            <div className="font-semibold">重要说明</div>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>本报告为自评量表的结构化提示，不替代心理治疗或医学诊断。</li>
              <li>如果你在现实生活中存在安全风险，请优先寻求线下支持与专业帮助。</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 hidden rounded-3xl border border-[color:var(--line)] bg-white p-6 print:block">
          <div className="text-lg font-semibold">打印说明</div>
          <div className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
            建议使用浏览器“打印”功能保存为 PDF，并妥善保管文件，避免隐私泄露。
          </div>
        </div>
      </div>
    </div>
  )
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-[color:var(--line)] bg-white/60 p-4">
      <div className="text-xs font-semibold text-[color:var(--muted)]">{title}</div>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

function titleOf(key: keyof typeof TITLE) {
  return TITLE[key]
}

const TITLE = {
  relationship_satisfaction: "关系满意度与需求落差",
  communication_conflict: "沟通与冲突方式",
  attachment_anxiety: "依恋焦虑（安全感）",
  attachment_avoidance: "依恋回避（亲密距离）",
  trust_jealousy: "信任与嫉妒",
  emotion_regulation: "情绪调节与冲动",
  self_worth: "自我价值与关系自尊",
  mood_anxiety: "低落/焦虑线索（轻筛）",
} as const
