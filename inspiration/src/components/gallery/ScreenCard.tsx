import { useState } from "react"
import { Link } from "react-router-dom"

import { MediaLightbox } from "@/components/media/MediaLightbox"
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
        style={{ animationDelay: `${Math.min(index, 10) * 30}ms` }}
      >
        <div
          className={cn(
            "shot-frame p-1.5 transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lift",
          )}
        >
          <button
            type="button"
            className="relative block w-full rounded-[10px] bg-[#dfe3ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            onClick={() => setOpen(true)}
            aria-label={`放大查看 ${board.title}`}
          >
            {cover?.type === "video" ? (
              <video
                className="shot-img rounded-[10px]"
                src={cover.src}
                poster={cover.poster}
                muted
                playsInline
              />
            ) : (
              <img
                src={cover?.src}
                alt={cover?.alt ?? board.title}
                className="shot-img rounded-[10px]"
                loading="lazy"
              />
            )}
          </button>
        </div>

        <div className="mt-2 px-0.5">
          <p className="text-[11px] text-muted-foreground">{meta.labelZh}</p>
          <h3 className="mt-0.5 font-display text-[14px] font-semibold tracking-tight">
            <Link to={`/boards/${board.slug}`} className="hover:underline">
              {board.title}
            </Link>
          </h3>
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
