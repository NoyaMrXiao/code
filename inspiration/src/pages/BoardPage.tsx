import { useState } from "react"
import { Navigate, useParams } from "react-router-dom"

import { BackBar } from "@/components/layout/BackBar"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { MediaLightbox } from "@/components/media/MediaLightbox"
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

        <div className="mb-5">
          <Badge variant="secondary">{meta.labelZh}</Badge>
          <h1 className="mt-2 font-display text-[24px] font-bold tracking-tight md:text-[28px]">
            {board.title}
          </h1>
          <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            {board.description}
          </p>
        </div>

        <div className="mb-7 flex flex-wrap gap-3">
          {board.media.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
              type="button"
              className="shot-frame shot-thumb relative shrink-0 p-1.5 text-left transition hover:-translate-y-0.5 hover:shadow-lift"
              onClick={() => {
                setMediaIndex(index)
                setOpen(true)
              }}
            >
              {item.type === "video" ? (
                <video
                  className="shot-img rounded-[10px]"
                  src={item.src}
                  poster={item.poster}
                  muted
                  playsInline
                />
              ) : (
                <img src={item.src} alt={item.alt} className="shot-img rounded-[10px]" />
              )}
            </button>
          ))}
        </div>

        <div className="grid max-w-3xl gap-3 md:grid-cols-2">
          <section className="rounded-2xl border border-border/80 bg-white/80 p-4">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
              產品
            </p>
            <p className="mb-2 text-[15px] font-medium">{board.product.title}</p>
            <ul className="space-y-2 text-[14px] leading-relaxed text-muted-foreground">
              {board.product.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-border/80 bg-white/80 p-4">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
              設計
            </p>
            <p className="mb-2 text-[15px] font-medium">{board.design.title}</p>
            <ul className="space-y-2 text-[14px] leading-relaxed text-muted-foreground">
              {board.design.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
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
