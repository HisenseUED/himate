export type SearchResult = {
  id: string
  title: string
  description: string
  url: string
  source: string
}

export type FeishuFormat = "document" | "spreadsheet" | "bitable" | "presentation" | "other"

export type FeishuOfficePreview =
  | { type: "grid"; sheetName: string; columns: string[]; rows: string[][] }
  | { type: "slides"; slides: { title: string; points: string[] }[] }

/** 独立面板的一个容器视图 */
export type PanelView =
  | {
      type: "search-results"
      title: string
      query: string
      results: SearchResult[]
    }
  | {
      type: "browser"
      title: string
      url: string
      provider?: "feishu"
      feishuFormat?: FeishuFormat
      officePreview?: FeishuOfficePreview
      description?: string
      source?: string
    }
  | {
      type: "file-preview"
      title: string
      fileName: string
      content: string
      asset?: { download: string; preview: string }
      fileType?: string
    }

/** 图片不进独立面板，改为蒙层图片查看器 */
export type ImageView = {
  type: "image"
  title: string
  fileName: string
  src: string
  alt?: string
  fileType?: string
}

export type VideoView = {
  type: "video"
  title: string
  fileName: string
  src: string
  poster: string
}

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
