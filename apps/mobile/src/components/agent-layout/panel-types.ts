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
  | (Extract<BasePanelView, { type: "file-preview" }> & {
      asset?: { pages?: readonly string[] }
    })

export type MediaView = ImageView | VideoView

/** 图片和视频使用模态查看器，其他制品进入全屏面板。 */
export type ArtifactTarget = PanelView | MediaView

/** 用制品标识重置切换前的容器状态。 */
export function panelViewKey(view: PanelView): string {
  if (view.type === "search-results") return `search-results:${view.query}`
  if (view.type === "browser") return `browser:${view.url}`
  return `file-preview:${view.asset?.download ?? view.fileName}`
}
