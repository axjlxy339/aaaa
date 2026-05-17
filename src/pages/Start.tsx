import { ArrowRight, FileText, HeartHandshake, Shield, Trash2 } from "lucide-react"
import type { ReactNode } from "react"
import { useEffect, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { SURVEY_BANK } from "@/survey/bank"
import { isAnswerSheetComplete } from "@/survey/scoring"
import { useSurveyStore } from "@/survey/store"

export default function Start() {
  const navigate = useNavigate()
  const hydrate = useSurveyStore((s) => s.hydrate)
  const sheet = useSurveyStore((s) => s.sheet)
  const report = useSurveyStore((s) => s.report)
  const resetAll = useSurveyStore((s) => s.resetAll)
  const loadDemo = useSurveyStore((s) => s.loadDemo)

  useEffect(() => {
    hydrate()
  }, [hydrate])

  const answeredCount = useMemo(() => Object.keys(sheet.answers).length, [sheet.answers])
  const total = SURVEY_BANK.items.length
  const complete = useMemo(() => isAnswerSheetComplete(sheet.answers, SURVEY_BANK), [sheet.answers])

  return (
    <div className="min-h-dvh bg-[color:var(--paper)] text-[color:var(--ink)]">
      <div className="mx-auto w-full max-w-[980px] px-6 py-10">
        <div className="relative overflow-hidden rounded-3xl border border-[color:var(--line)] bg-[color:var(--paper-elev)] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">
          <div className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:radial-gradient(circle_at_20%_10%,rgba(198,121,84,0.16),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(34,94,75,0.14),transparent_55%),radial-gradient(circle_at_40%_90%,rgba(54,91,121,0.14),transparent_50%)]" />
          <div className="relative">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--line)] bg-[color:var(--paper)]">
                <HeartHandshake className="h-5 w-5 text-[color:var(--accent)]" />
              </div>
              <div className="min-w-0">
                <h1 className="text-balance font-[var(--font-display)] text-3xl leading-tight tracking-tight">
                  情感心理调查问卷
                </h1>
                <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-[color:var(--muted)]">
                  用一份结构化自评，快速捕捉你在亲密关系中的核心议题与当下心理想法，并生成一份可用于开导的解读报告。
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <InfoCard
                icon={<FileText className="h-4 w-4 text-[color:var(--accent)]" />}
                title="用时"
                desc={`约 5–12 分钟（共 ${total} 题）`}
              />
              <InfoCard
                icon={<Shield className="h-4 w-4 text-[color:var(--accent-2)]" />}
                title="隐私"
                desc="默认仅保存在本地浏览器，可随时清除。"
              />
              <InfoCard
                icon={<span className="text-sm font-semibold text-[color:var(--ink)]">1–5</span>}
                title="作答方式"
                desc="1=非常不同意，5=非常同意。"
              />
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-[color:var(--line)] bg-white/40 p-5 text-sm leading-relaxed">
              <div className="font-semibold">重要说明</div>
              <ul className="list-disc space-y-2 pl-5 text-[color:var(--muted)]">
                <li>本系统为自评量表的结构化提示，不替代心理治疗或医学诊断。</li>
                <li>请以“最近两周/最近一个月的你”为时间窗口作答。</li>
                <li>若出现强烈绝望、失控冲动或安全风险，请优先寻求线下支持与专业帮助。</li>
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[color:var(--muted)]">
                {answeredCount > 0 && !complete ? (
                  <span className="rounded-full border border-[color:var(--line)] bg-white/55 px-3 py-1">
                    已暂存进度：{answeredCount}/{total}
                  </span>
                ) : null}
                {report ? (
                  <button
                    type="button"
                    onClick={() => navigate("/report")}
                    className="rounded-full border border-[color:var(--line)] bg-white/55 px-3 py-1 transition hover:bg-white/80"
                  >
                    查看上次报告
                  </button>
                ) : null}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    resetAll()
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm font-medium transition hover:bg-white/80"
                >
                  <Trash2 className="h-4 w-4" />
                  清除本地数据
                </button>

                <button
                  type="button"
                  onClick={() => {
                    loadDemo()
                    navigate("/report")
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm font-medium transition hover:bg-white/80"
                >
                  <FileText className="h-4 w-4" />
                  示例报告
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/survey")}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--ink)] px-5 py-2.5 text-sm font-semibold text-[color:var(--paper)] shadow-[0_12px_30px_rgba(18,24,22,0.25)] transition hover:translate-y-[-1px] hover:shadow-[0_18px_40px_rgba(18,24,22,0.28)]"
                >
                  开始测评
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-[color:var(--muted)]">
          你可以把报告复制给咨询师，或下载 JSON 留档。
        </div>
      </div>
    </div>
  )
}

function InfoCard({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[color:var(--line)] bg-white/55 p-4">
      <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl border border-[color:var(--line)] bg-[color:var(--paper)]">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold">{title}</div>
        <div className="mt-1 text-xs leading-relaxed text-[color:var(--muted)]">{desc}</div>
      </div>
    </div>
  )
}
