import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Download, X } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { IconButton } from "./icon-button"

const actionClass = "text-white/80 hover:bg-white/15 hover:text-white disabled:opacity-40"

export function MediaViewer({ title, fileName, onClose, tools, children, onKeyDown }: {
  title: string
  fileName: string
  onClose: () => void
  tools?: ReactNode
  children: ReactNode
  onKeyDown?: ComponentProps<"div">["onKeyDown"]
}) {
  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogPortal>
        <DialogOverlay className="z-60 bg-black/80 backdrop-blur-sm" />
        <DialogPrimitive.Popup className="fixed inset-0 z-60 flex flex-col outline-none" onKeyDown={onKeyDown}>
          <header className="flex min-h-13 shrink-0 items-center gap-2 px-4 text-white/90">
            <DialogTitle className="sr-only">{title}</DialogTitle>
            <span className="min-w-0 flex-1 truncate text-base font-medium">{fileName}</span>
            <div className="flex shrink-0 items-center gap-1">
              {tools}
              {tools && <span className="mx-1 h-4 w-px bg-white/25" />}
              <Tooltip>
                <TooltipTrigger render={<button type="button" aria-label="下载" className={cn("grid size-9 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white", actionClass)} />}><Download className="size-4" /></TooltipTrigger>
                <TooltipContent side="bottom">下载</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger render={<DialogClose render={<IconButton className={cn("size-9", actionClass)} aria-label="关闭"><X /></IconButton>} />} />
                <TooltipContent side="bottom">关闭</TooltipContent>
              </Tooltip>
            </div>
          </header>
          <div
            className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-4 sm:p-6"
            onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
          >
            {children}
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  )
}

export function ViewerAction({ children, disabled, label, onClick }: { children: ReactNode; disabled?: boolean; label: string; onClick: () => void }) {
  return <Tooltip>
    <TooltipTrigger render={<IconButton aria-label={label} disabled={disabled} onClick={onClick} className={actionClass}>{children}</IconButton>} />
    <TooltipContent side="bottom">{label}</TooltipContent>
  </Tooltip>
}
