import {
  BookOpen,
  UsersRound,
  Plane,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Bot,
  CalendarClock,
  File,
  FileText,
  Globe,
  FolderOpen,
  House,
  GraduationCap,
  MessageSquareText,
  Plug,
  Presentation,
  Puzzle,
  TableProperties,
  type LucideIcon,
} from "lucide-react"
import type { FeishuFormat, PanelView } from "./panel-types"

export type ContextType =
  | "upload"
  | "文件库"
  | "最近的对话"
  | "专家"
  | "技能"
  | "连接器"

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

export const navigationIcons = {
  newConversation: House,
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

export const recommendationIcons: Record<string, LucideIcon> = {
  knowledge: BookOpen,
  hr: UsersRound,
  travel: Plane,
  office: BriefcaseBusiness,
  data: ChartNoAxesCombined,
}
