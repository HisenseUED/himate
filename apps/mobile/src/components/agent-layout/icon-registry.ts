import { Bot, CalendarClock, File, FileText, Globe, Presentation, TableProperties, FolderOpen, MessageSquarePlus, MessageSquareText, Plug, Puzzle, type LucideIcon, GraduationCap } from "lucide-react"
import type { FeishuFormat, PanelView } from "./panel-types"

export type ContextType =
  | "upload"
  | "文件库"
  | "最近的对话"
  | "专家"
  | "技能"
  | "连接器"

export const navigationIcons = {
  newConversation: MessageSquarePlus,
  // 移动端用作「专家」入口，与桌面同为 graduation-cap
  capabilityHub: GraduationCap,
  scheduledTask: CalendarClock,
  fileLibrary: FolderOpen,
} satisfies Record<string, LucideIcon>

export const contextIcons: Record<ContextType, LucideIcon> = {
  upload: FileText,
  文件库: FolderOpen,
  最近的对话: MessageSquareText,
  专家: Bot,
  技能: Puzzle,
  连接器: Plug,
}

export const artifactIcons = { online: Globe, file: File }

const feishuArtifactIcons = {
  document: FileText,
  spreadsheet: TableProperties,
  bitable: TableProperties,
  presentation: Presentation,
  other: File,
} satisfies Record<FeishuFormat, LucideIcon>

export function onlineArtifactIcon(view: Extract<PanelView, { type: "browser" }>): LucideIcon {
  return view.provider === "feishu" ? feishuArtifactIcons[view.feishuFormat ?? "other"] : artifactIcons.online
}

export function fileArtifactIcon(fileName: string): LucideIcon {
  if (/\.(doc|docx|docm|dot|dotx|dotm)$/i.test(fileName)) return FileText
  if (/\.(xls|xlsx|xlsm|xlsb|xlt|xltx|xltm|csv|tsv)$/i.test(fileName)) return TableProperties
  if (/\.(ppt|pptx|pptm|pps|ppsx|ppsm|pot|potx|potm)$/i.test(fileName)) return Presentation
  return artifactIcons.file
}
