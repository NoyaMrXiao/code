import { useState } from "react"
import { Link } from "react-router-dom"

import { MediaLightbox, ZoomHint } from "@/components/media/MediaLightbox"
import { Badge } from "@/components/ui/badge"
import { categoryMeta, type Board } from "@/data/boards"
import { cn } from "@/lib/utils"

type ScreenCardProps = {
  board: Board
  index?: number
}

export function ScreenCard({ board, index = 0 }: ScreenCardProps) {
  const [open, setOpen] = useState(false)
  const cover = board.media[0]
  const meta = categoryMeta[board.category]

  return (
    <>
      <article
        className="group animate-fade-up"
        style={{ animationDelay: `${Math.min(index, 10) * 35}ms` }}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl bg-[#e7e9ee] p-3 ring-1 ring-black/[0.05] transition duration-300",
            "gallery-dot group-hover:-translate-y-1 group-hover:shadow-lift",
          )}
        >
          <button
            type="button"
            className="relative block w-full overflow-hidden rounded-[18px] bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            onClick={() => setOpen(true)}
            aria-label={`放大查看 ${board.title}`}
          >
            {cover?.type === "video" ? (
              <video
                className="aspect-[9/19] w-full object-cover"
                src={cover.src}
                poster={cover.poster}
                muted
                playsInline
              />
            ) : (
              <img
                src={cover?.src}
                alt={cover?.alt ?? board.title}
                className="aspect-[9/19] w-full object-cover"
                loading="lazy"
              />
            )}
            <span className="pointer-events-none absolute bottom-3 right-3 opacity-0 transition group-hover:opacity-100">
              <ZoomHint />
            </span>
          </button>
        </div>

        <div className="mt-3 space-y-1.5 px-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="secondary">{meta.labelZh}</Badge>
            {board.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
          <h3 className="font-display text-[14px] font-semibold tracking-tight">
            <Link to={`/boards/${board.slug}`} className="hover:underline">
              {board.title}
            </Link>
          </h3>
          <p className="line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
            {board.summary}
          </p>
          <p className="text-[11px] text-muted-foreground/80">靈感來源：{board.inspiredBy}</p>
        </div>
      </article>

      <MediaLightbox
        items={board.media}
        index={0}
        open={open}
        onClose={() => setOpen(false)}
        onIndexChange={() => undefined}
      />
    </>
  )
}
