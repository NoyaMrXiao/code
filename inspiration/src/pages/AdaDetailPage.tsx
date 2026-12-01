import { useState } from "react"
import { Navigate, useParams } from "react-router-dom"

import { BackBar } from "@/components/layout/BackBar"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { MediaLightbox, ZoomHint } from "@/components/media/MediaLightbox"
import { Badge } from "@/components/ui/badge"
import { adaCategoryLabel, getAdaWinner } from "@/data/adaWinners"
import type { MediaItem } from "@/data/boards"

export function AdaDetailPage() {
  const { slug = "" } = useParams()
  const item = getAdaWinner(slug)
  const [open, setOpen] = useState(false)
  const [mediaIndex, setMediaIndex] = useState(0)

  if (!item) return <Navigate to="/ada" replace />

  const media: MediaItem[] = item.shots.map((src, index) => ({
    type: "image",
    src,
    alt: `${item.name} 完整介面截圖 ${index + 1}`,
  }))

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <div className="ipad-shell px-5 pb-10 pt-4 safe-px md:px-8">
        <BackBar to="/ada" label="返回獲獎" />

        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="text-[14px] text-muted-foreground">
            共 {media.length} 張截圖 · 左右滑動查看全部
          </p>
        </div>

        <div className="-mx-5 mb-8 flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory md:-mx-8 md:px-8">
          {media.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              className="shot-frame relative w-[min(42vw,280px)] shrink-0 snap-start p-3 text-left md:w-[300px] md:p-4"
              onClick={() => {
                setMediaIndex(index)
                setOpen(true)
              }}
            >
              <img src={shot.src} alt={shot.alt} className="shot-img rounded-[16px]" />
              <span className="pointer-events-none absolute bottom-5 left-5 rounded-full bg-black/55 px-2.5 py-1 text-[12px] font-medium text-white">
                {index + 1}/{media.length}
              </span>
              <span className="pointer-events-none absolute bottom-5 right-5">
                <ZoomHint />
              </span>
            </button>
          ))}
        </div>

        <div className="max-w-3xl">
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge variant="secondary">{item.year}</Badge>
            <Badge variant="outline">{adaCategoryLabel[item.category]}</Badge>
          </div>

          <h1 className="font-display text-[28px] font-bold tracking-tight md:text-[34px]">
            {item.name}
          </h1>
          <p className="mt-1 text-[15px] text-muted-foreground">
            {item.developer} · {item.platforms}
          </p>

          <section className="mt-6 rounded-3xl border border-border/80 bg-white/80 p-5 md:p-6">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
              為什麼獲獎
            </p>
            <p className="text-[16px] leading-relaxed md:text-[17px]">{item.whyWon}</p>
            <a
              className="mt-4 inline-flex min-h-11 items-center text-[14px] font-semibold text-signal-deep hover:underline"
              href={item.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Apple 官方來源 →
            </a>
          </section>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <section className="rounded-3xl border border-border/80 bg-white/80 p-5">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                產品
              </p>
              <ul className="space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                {item.productTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
            <section className="rounded-3xl border border-border/80 bg-white/80 p-5">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                設計
              </p>
              <ul className="space-y-2.5 text-[15px] leading-relaxed text-muted-foreground">
                {item.designTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
      <SiteFooter />
      <MediaLightbox
        items={media}
        index={mediaIndex}
        open={open}
        onClose={() => setOpen(false)}
        onIndexChange={setMediaIndex}
      />
    </div>
  )
}
