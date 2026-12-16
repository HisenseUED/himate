import { useState } from "react"
import { FunctionSquare } from "lucide-react"

import { cn } from "@/lib/utils"
import type { FeishuOfficePreview } from "./panel-types"

export function FeishuSheetPreview({ sheet }: { sheet: Extract<FeishuOfficePreview, { type: "grid" }> }) {
  const [selection, setSelection] = useState({ row: 0, column: 0 })
  const rows = [sheet.columns, ...sheet.rows]
  const columnLetter = (column: number) => String.fromCharCode(65 + column)
  const rowCount = Math.max(24, rows.length)
  const columnCount = Math.max(8, sheet.columns.length)

  return <section aria-label="表格预览" className="flex min-h-0 min-w-0 flex-1 flex-col bg-background">
    <div className="flex h-9 shrink-0 items-center border-b text-sm">
      <output aria-label="当前单元格" className="w-14 shrink-0 border-r text-center tabular-nums">{columnLetter(selection.column)}{selection.row + 1}</output>
      <FunctionSquare aria-hidden="true" className="mx-3 size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 truncate pr-3">{rows[selection.row]?.[selection.column]}</span>
    </div>
    <div className="min-h-0 flex-1 overflow-auto">
      <table aria-label={sheet.sheetName} className="w-max border-separate border-spacing-0 text-xs tabular-nums">
        <thead className="sticky top-0 z-10 bg-secondary text-muted-foreground">
          <tr>
            <td className="sticky left-0 z-10 w-9 border-r border-b bg-secondary" />
            {Array.from({ length: columnCount }, (_, column) => <th key={column} scope="col" className={cn("h-7 min-w-24 border-r border-b font-medium", column === 0 && "min-w-36")}>{columnLetter(column)}</th>)}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rowCount }, (_, row) => <tr key={row}>
            <th scope="row" className="sticky left-0 w-9 border-r border-b bg-secondary font-normal text-muted-foreground">{row + 1}</th>
            {Array.from({ length: columnCount }, (_, column) => {
              const selected = selection.row === row && selection.column === column
              const value = rows[row]?.[column]
              return <td key={column} className={cn("h-7 whitespace-nowrap border-r border-b p-0", row === 0 && value !== undefined && "bg-info/10 font-semibold")}>
                {value !== undefined && <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelection({ row, column })}
                  className={cn("block h-7 w-full px-2 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring", selected && "outline-2 -outline-offset-2 outline-info")}
                >{value}</button>}
              </td>
            })}
          </tr>)}
        </tbody>
      </table>
    </div>
    <div className="flex h-9 shrink-0 items-end border-t bg-secondary px-3">
      <span className="flex h-8 items-center border-b-2 border-info bg-background px-3 text-xs font-medium">{sheet.sheetName}</span>
    </div>
  </section>
}

export function FeishuSlidesPreview({ deck }: { deck: Extract<FeishuOfficePreview, { type: "slides" }> }) {
  const [page, setPage] = useState(0)
  const slide = deck.slides[page]

  return <section aria-label="演示文稿预览" className="flex min-h-0 min-w-0 flex-1 flex-col bg-secondary">
    <div className="flex min-h-0 flex-1">
      <nav aria-label="幻灯片" className="w-[26%] max-w-40 shrink-0 space-y-3 overflow-y-auto border-r bg-background p-2">
        {deck.slides.map(({ title }, index) => <button
          type="button"
          key={index}
          aria-label={`第 ${index + 1} 页：${title}`}
          aria-current={index === page ? "page" : undefined}
          onClick={() => setPage(index)}
          className={cn("block w-full rounded-md border p-1 text-left text-xs hover:bg-secondary", index === page && "border-info bg-info/10")}
        >
          <span className="block aspect-video overflow-hidden rounded-sm border bg-background px-1.5 py-1">
            <span className="block truncate font-semibold">{title}</span>
            <span className="mt-1 block h-px w-1/2 bg-info/60" />
          </span>
          <span className="block px-1 pt-1 text-muted-foreground">{index + 1}</span>
        </button>)}
      </nav>
      <div className="flex min-w-0 flex-1 overflow-auto p-3">
        <article className="@container relative m-auto flex aspect-video w-full max-w-3xl flex-col justify-center overflow-hidden border bg-background px-[8%] shadow-sm">
          <div className="absolute inset-y-0 left-0 w-1.5 bg-info" />
          <h2 className="text-sm leading-tight font-semibold @min-[300px]:text-xl @min-[500px]:text-3xl">{slide.title}</h2>
          <ul className="mt-2 space-y-1 text-[10px] leading-snug text-muted-foreground @min-[300px]:text-xs @min-[500px]:text-base">
            {slide.points.map(point => <li key={point}>{point}</li>)}
          </ul>
        </article>
      </div>
    </div>
    <div className="shrink-0 border-t bg-background px-3 py-2 text-xs text-muted-foreground" aria-live="polite">第 {page + 1} 页，共 {deck.slides.length} 页</div>
  </section>
}
