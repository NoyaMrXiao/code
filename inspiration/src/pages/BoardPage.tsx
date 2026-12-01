import { useState } from "react"
import { Navigate, useParams } from "react-router-dom"

import { BackBar } from "@/components/layout/BackBar"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { MediaLightbox, ZoomHint } from "@/components/media/MediaLightbox"
import { Badge } from "@/components/ui/badge"
import { categoryMeta, getBoard } from "@/data/boards"

export function BoardPage() {
  const { slug = "" } = useParams()
  const board = getBoard(slug)
  const [open, setOpen] = useState(false)
  const [mediaIndex, setMediaIndex] = useState(0)

  if (!board) {
    return <Navigate to="/patterns" replace />
  }

  const meta = categoryMeta[board.category]

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <div className="ipad-shell px-5 pb-10 pt-4 safe-px md:px-8">
        <BackBar to="/patterns" label="返回模式" />

        <div className="grid gap-8 lg:grid-cols-[minmax(360px,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-10">
          <aside className="space-y-4 lg:sticky lg:top-[88px]">
            {board.media.map((item, index) => (
              <button
                key={`${item.src}-${index}`}
                type="button"
                className="shot-frame relative block w-full p-3 text-left md:p-4"
                onClick={() => {
                  setMediaIndex(index)
                  setOpen(true)
                }}
              >
                {item.type === "video" ? (
                  <video
                    className="shot-img rounded-[16px]"
                    src={item.src}
                    poster={item.poster}
                    muted
                    playsInline
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="shot-img rounded-[16px]"
                  />
                )}
                <span className="pointer-events-none absolute bottom-6 right-6">
                  <ZoomHint />
                </span>
              </button>
            ))}
          </aside>

          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge variant="secondary">{meta.labelZh}</Badge>
            </div>
            <h1 className="font-display text-[28px] font-bold tracking-tight md:text-[34px]">
              {board.title}
            </h1>
            <p className="mt-2 text-[16px] leading-relaxed text-muted-foreground">
              {board.description}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <section className="rounded-3xl border border-border/80 bg-white/80 p-5">
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                  產品
                </p>
                <p className="mb-3 text-[16px] font-medium">{board.product.title}</p>
                <ul className="space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  {board.product.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </section>
              <section className="rounded-3xl border border-border/80 bg-white/80 p-5">
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                  設計
                </p>
                <p className="mb-3 text-[16px] font-medium">{board.design.title}</p>
                <ul className="space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                  {board.design.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
      <MediaLightbox
        items={board.media}
        index={mediaIndex}
        open={open}
        onClose={() => setOpen(false)}
        onIndexChange={setMediaIndex}
      />
    </div>
  )
}
