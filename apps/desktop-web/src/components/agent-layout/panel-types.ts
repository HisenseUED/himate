import type { ImageView, PanelView as BasePanelView, VideoView } from "@/agent-ui/immersive/contracts"

export type { ImageView, SearchResult, VideoView } from "@/agent-ui/immersive/contracts"

export type FeishuFormat = "document" | "spreadsheet" | "bitable" | "presentation" | "other"

export type FeishuOfficePreview =
  | { type: "grid"; sheetName: string; columns: string[]; rows: string[][] }
  | { type: "slides"; slides: { title: string; points: string[] }[] }

/** 基准负责路由、provider 和文件地址，产品只补充本地预览数据。 */
export type PanelView =
  | Extract<BasePanelView, { type: "search-results" }>
  | (Extract<BasePanelView, { type: "browser" }> & {
      feishuFormat?: FeishuFormat
      officePreview?: FeishuOfficePreview
    })
  | Extract<BasePanelView, { type: "file-preview" }>

export type MediaView = ImageView | VideoView

/** 图片和视频使用模态查看器，其他制品进入右侧面板。 */
export type ArtifactTarget = PanelView | MediaView

/** 独立面板顶部 Tab 中的一个容器实例 */
export type PanelTab = { id: string } & PanelView

/** 用于判断某个容器是否已经在 Tab 中打开，避免重复开同一个容器 */
export function panelViewKey(view: PanelView): string {
  if (view.type === "search-results") return `search-results:${view.query}`
  if (view.type === "browser") return `browser:${view.url}`
  return `file-preview:${view.fileName}`
}
