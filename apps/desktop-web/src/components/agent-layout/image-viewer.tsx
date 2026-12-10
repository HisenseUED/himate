import { useState } from "react"
import { Minus, Plus, RotateCw } from "lucide-react"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { MediaViewer, ViewerAction } from "./media-viewer"
import type { ImageView } from "./panel-types"

const ZOOM_STEPS = [0.5, 0.75, 1, 1.5, 2, 3]

export function ImageViewer({ onClose, view }: { onClose: () => void; view: ImageView }) {
  const [zoomIndex, setZoomIndex] = useState(2)
  const [rotation, setRotation] = useState(0)
  const quarterTurn = rotation % 180 !== 0
  const zoom = ZOOM_STEPS[zoomIndex]
  const zoomOut = () => setZoomIndex((index) => Math.max(0, index - 1))
  const zoomIn = () => setZoomIndex((index) => Math.min(ZOOM_STEPS.length - 1, index + 1))

  return <MediaViewer
    {...view}
    onClose={onClose}
    onKeyDown={(event) => {
      if (event.key === "+" || event.key === "=") zoomIn()
      if (event.key === "-") zoomOut()
    }}
    tools={<>
      <ViewerAction label="缩小" disabled={zoomIndex === 0} onClick={zoomOut}><Minus /></ViewerAction>
      <Tooltip>
        <TooltipTrigger render={<button type="button" aria-label="重置缩放" className="h-7 min-w-14 rounded-full px-2 text-xs tabular-nums text-white/80 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60" onClick={() => setZoomIndex(2)}>{Math.round(zoom * 100)}%</button>} />
        <TooltipContent side="bottom">重置缩放</TooltipContent>
      </Tooltip>
      <ViewerAction label="放大" disabled={zoomIndex === ZOOM_STEPS.length - 1} onClick={zoomIn}><Plus /></ViewerAction>
      <ViewerAction label="旋转" onClick={() => setRotation((angle) => angle + 90)}><RotateCw /></ViewerAction>
    </>}
  >
    <img
      src={view.src}
      alt={view.alt ?? view.title}
      className="shrink-0 origin-center rounded-lg bg-white shadow-2xl transition-transform duration-200 motion-reduce:transition-none"
      style={{
        maxWidth: quarterTurn ? "calc(100dvh - 7rem)" : "100%",
        maxHeight: quarterTurn ? "calc(100vw - 3rem)" : "calc(100dvh - 7rem)",
        transform: `scale(${zoom}) rotate(${rotation}deg)`,
      }}
    />
  </MediaViewer>
}
