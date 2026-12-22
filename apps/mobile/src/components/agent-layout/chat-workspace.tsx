import { lazy, Suspense } from "react"
import type { Conversation } from "./sidebar"
import type { ContextItem } from "./composer"
import type { AppConfig } from "@/agent-ui/immersive/contracts"
import type { ArtifactTarget } from "@/agent-ui/immersive/contracts"
import { cn } from "@/lib/utils"

const ConversationPage = lazy(() => import("./conversation-page").then(({ ConversationPage }) => ({ default: ConversationPage })))
const NewConversationPage = lazy(() => import("./new-conversation-page").then(({ NewConversationPage }) => ({ default: NewConversationPage })))

type ChatWorkspaceProps = {
  config: AppConfig
  createDraftScene: import("@/agent-ui/immersive/contracts").ImmersiveDraftSceneFactory
  onSceneChange: (conversation: Conversation, scene: NonNullable<Conversation["scene"]>) => void
  onDelete: (conversation: Conversation) => void
  activeConversation: Conversation | null
  /** HiMate 移动端：从专家页召唤的专家，新对话页按 key 重置并预选 */
  summonedExpert?: { name: string; key: number } | null
  activeConversationPinned: boolean
  isSidebarDocked: boolean
  onNewChat: () => void
  onPinnedChange: (conversation: Conversation, pinned: boolean) => void
  onRename: (conversation: Conversation) => void
  onOpenArtifact: (target: ArtifactTarget) => void
  onApprovalStatusChange: (conversation: Conversation, status: "approved" | "rejected") => void
  onOpenSidebar: () => void
  onStartConversation: (message: string, context: ContextItem[]) => void
  panelOpen: boolean
  panelAtDefaultSplit: boolean
}

export function ChatWorkspace({
  config,
  createDraftScene,
  onSceneChange,
  onDelete,
  activeConversation,
  summonedExpert,
  activeConversationPinned,
  isSidebarDocked,
  onNewChat,
  onPinnedChange,
  onRename,
  onOpenArtifact,
  onApprovalStatusChange,
  onOpenSidebar,
  onStartConversation,
  panelAtDefaultSplit,
}: ChatWorkspaceProps) {
  return (
    <section className={cn(
      "flex min-w-0 flex-1 flex-col bg-background-desktop max-[659px]:bg-background pb-(--host-bottom-inset,0px) min-[660px]:min-w-[420px]",
      // 面板默认分栏：对话区取可用宽度的一半，下限 420px，上限 800px。
      // 上限来自对话内容本身的 max-w-3xl（768px）加左右 padding，超过就是浪费；
      // 富余空间全部留给独立面板，因为网页与文档预览越宽越好读。
      panelAtDefaultSplit && "w-[clamp(420px,50%,800px)] flex-none",
    )}>
      <Suspense fallback={<div role="status" className="grid flex-1 place-items-center text-sm text-muted-foreground">正在加载对话…</div>}>
        {activeConversation ? (
          <ConversationPage
            config={config}
            createDraftScene={createDraftScene}
            onSceneChange={onSceneChange}
            onDelete={onDelete}
            conversation={activeConversation}
            pinned={activeConversationPinned}
            isSidebarDocked={isSidebarDocked}
            onNewChat={onNewChat}
            onOpenSidebar={onOpenSidebar}
            onOpenArtifact={onOpenArtifact}
            onApprovalStatusChange={onApprovalStatusChange}
            onPinnedChange={onPinnedChange}
            onRename={onRename}
          />
        ) : (
          <NewConversationPage
            key={summonedExpert?.key ?? "new"}
            initialExpert={summonedExpert?.name ?? null}
            config={config}
            isSidebarDocked={isSidebarDocked}
            onOpenSidebar={onOpenSidebar}
            onStartConversation={onStartConversation}
          />
        )}
      </Suspense>
    </section>
  )
}
