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
        <div className={cn("shot-frame gallery-dot p-3 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lift md:p-4")}>
          <button
            type="button"
            className="relative block w-full rounded-[16px] bg-[#dfe3ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            onClick={() => setOpen(true)}
            aria-label={`放大查看 ${board.title}`}
          >
            {cover?.type === "video" ? (
              <video
                className="shot-img rounded-[16px]"
                src={cover.src}
                poster={cover.poster}
                muted
                playsInline
              />
            ) : (
              <img
                src={cover?.src}
                alt={cover?.alt ?? board.title}
                className="shot-img rounded-[16px]"
                loading="lazy"
              />
            )}
            <span className="pointer-events-none absolute bottom-3 right-3">
              <ZoomHint />
            </span>
          </button>
        </div>

        <div className="mt-3 space-y-2 px-1">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{meta.labelZh}</Badge>
          </div>
          <h3 className="font-display text-[17px] font-semibold tracking-tight">
            <Link to={`/boards/${board.slug}`} className="hover:underline">
              {board.title}
            </Link>
          </h3>
          <p className="line-clamp-2 text-[14px] leading-relaxed text-muted-foreground">
            {board.summary}
          </p>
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
