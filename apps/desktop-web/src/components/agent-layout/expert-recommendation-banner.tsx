import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"
import { expertCatalog, marketBanners, type Expert } from "./expert-data"

export function ExpertRecommendationBanner({ onSelect }: { onSelect: (expert: Expert) => void }) {
  const [index, setIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)
  const [hovered, setHovered] = useState(false)
  // 只记录键盘焦点（:focus-visible）：鼠标点击翻页按钮后焦点留在按钮上，不能因此让按钮在移出后常显
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(() => typeof document === "undefined" || !document.hidden)
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const count = marketBanners.length

  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener("visibilitychange", update)
    return () => document.removeEventListener("visibilitychange", update)
  }, [])
  useEffect(() => {
    if (!autoPlay || hovered || focused || reducedMotion || !visible) return
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % count), 5000)
    return () => window.clearInterval(timer)
  }, [autoPlay, hovered, focused, reducedMotion, visible, count])

  return <section aria-label="精选专家推荐" aria-roledescription="轮播" className="theme-light relative mb-6 text-foreground overflow-hidden rounded-2xl bg-success/8" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={(event) => setFocused(event.target.matches(":focus-visible"))} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
    <div className="flex transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
      {marketBanners.map((item, slideIndex) => {
        const campaign = !("expertId" in item)
        const expert = campaign ? undefined : expertCatalog.find((candidate) => candidate.id === item.expertId)
        return <div key={item.id} aria-label={`${slideIndex + 1} / ${count}：${expert?.name ?? item.title}`} aria-roledescription="幻灯片" role="group" aria-hidden={slideIndex !== index} inert={slideIndex !== index || undefined} className={cn("relative flex h-[180px] w-full shrink-0 items-end overflow-hidden bg-cover bg-right bg-no-repeat px-6 pt-6 pb-12 text-foreground @min-[660px]/experts:px-8", campaign && "items-center px-11 pb-7 @min-[660px]/experts:px-11 @max-[900px]/experts:bg-position-[right_-88px_center] @max-[520px]/experts:bg-position-[right_-143px_center] @min-[1290px]/experts:bg-size-[100%_100%]", item.tone === "dark" && "dark bg-background px-11 @min-[660px]/experts:px-11")} style={{ backgroundImage: `url(${item.background})` }}>
          {campaign && <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-background via-background/95 to-transparent @min-[660px]/experts:hidden" />}
          {item.tone === "dark" && <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/90 via-background/65 to-transparent @min-[660px]/experts:from-transparent @min-[660px]/experts:via-transparent" />}
          {expert && <Button variant="ghost" aria-label={`查看${expert.name}详情`} className="absolute inset-0 h-full w-full rounded-none hover:bg-transparent focus-visible:ring-inset" onClick={() => onSelect(expert)} />}
          <div className={cn("pointer-events-none relative z-10 max-w-full @min-[660px]/experts:max-w-[65%]", campaign && "w-[60%] min-w-[min(190px,100%)]")}>
            <h2 className={cn("text-xl font-semibold leading-7 tracking-tight", campaign && "@max-[520px]/experts:text-lg")}>{item.title}</h2>
            <p className={cn("mt-1 text-sm leading-5", campaign && "whitespace-pre-line @max-[520px]/experts:text-[13px]", campaign || item.tone === "dark" ? "text-foreground/80" : "text-muted-foreground")}>{item.description}</p>
          </div>
        </div>
      })}
    </div>
    {/* 背景必须不透明：muted 是 4% 透明色，直接当底色会透出 Banner 图，因此在不透明的 popover 底色上叠一层 muted 渐变 */}
    {/* 垂直居中交给外层容器：Button 按下时的 active:translate-y-px 会覆盖 -translate-y-1/2，按钮下跳后松开落在按钮外，click 丢失 */}
    {([{ step: -1, label: "上一条推荐", Icon: ChevronLeft }, { step: 1, label: "下一条推荐", Icon: ChevronRight }] as const).map(({ step, label, Icon }) => <div key={step} className={cn("pointer-events-none absolute inset-y-0 z-20 flex items-center", step < 0 ? "left-2" : "right-2")}>
      <Button variant="outline" size="icon" aria-label={label} className={cn("rounded-full border-0 bg-popover shadow-md transition-opacity hover:bg-popover hover:bg-linear-to-b hover:from-muted hover:to-muted dark:bg-popover dark:hover:bg-popover motion-reduce:transition-none [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100", hovered || focused ? "pointer-events-auto opacity-100" : "opacity-0")} onClick={() => { setIndex((value) => (value + step + count) % count); setAutoPlay(false) }}><Icon /></Button>
    </div>)}
    <div role="group" aria-label="推荐分页" className={cn("absolute bottom-2 left-6 z-20 flex items-center gap-0 @min-[660px]/experts:left-8", marketBanners[index].tone === "dark" && "dark")}>
      {marketBanners.map((item, page) => <Button key={item.id} variant="ghost" aria-label={`查看第${page + 1}条推荐`} aria-pressed={page === index} className={cn("h-7 w-3 min-w-0 rounded-full p-0 transition-[width] motion-reduce:transition-none hover:bg-transparent", page === index && "w-5")} onClick={() => { setIndex(page); setAutoPlay(false) }}><span className={cn("h-1.5 w-1.5 rounded-full bg-foreground/20 transition-[width,background-color] motion-reduce:transition-none", page === index && "w-3.5 bg-foreground")} /></Button>)}
    </div>
  </section>
}
