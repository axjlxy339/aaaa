import { Copy, Download, Printer } from "lucide-react"
import { useMemo, useState } from "react"
import { buildTextReport } from "@/survey/report"
import type { SurveyReport } from "@/survey/types"

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export default function ReportActions({ report }: { report: SurveyReport }) {
  const [copied, setCopied] = useState(false)
  const text = useMemo(() => buildTextReport(report), [report])

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1400)
          } catch {
            return
          }
        }}
        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm font-semibold transition hover:bg-white/80"
      >
        <Copy className="h-4 w-4" />
        {copied ? "已复制" : "复制报告"}
      </button>

      <button
        type="button"
        onClick={() => downloadJson(`情感心理报告_${new Date(report.createdAt).toISOString().slice(0, 10)}.json`, report)}
        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:var(--line)] bg-white/55 px-4 py-2 text-sm font-semibold transition hover:bg-white/80"
      >
        <Download className="h-4 w-4" />
        下载 JSON
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--ink)] px-4 py-2 text-sm font-semibold text-[color:var(--paper)] shadow-[0_12px_30px_rgba(18,24,22,0.25)] transition hover:translate-y-[-1px] hover:shadow-[0_18px_40px_rgba(18,24,22,0.28)]"
      >
        <Printer className="h-4 w-4" />
        打印 / 转 PDF
      </button>
    </div>
  )
}

