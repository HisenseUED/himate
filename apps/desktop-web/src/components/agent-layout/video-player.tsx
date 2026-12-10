import { MediaViewer } from "./media-viewer"
import type { VideoView } from "./panel-types"

export function VideoPlayer({ view, onClose }: { view: VideoView; onClose: () => void }) {
  return (
    <MediaViewer {...view} onClose={onClose}>
      <video
        className="block max-h-[calc(100dvh-7rem)] w-full max-w-5xl rounded-lg bg-black"
        aria-label={view.title}
        src={view.src}
        poster={view.poster}
        controls
        controlsList="nodownload"
        autoPlay
        playsInline
        preload="metadata"
      />
    </MediaViewer>
  )
}
