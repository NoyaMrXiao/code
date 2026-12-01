import { useState } from "react"
import { Navigate, useParams } from "react-router-dom"

import { BackBar } from "@/components/layout/BackBar"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { MediaLightbox } from "@/components/media/MediaLightbox"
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

        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap gap-2">
              <Badge variant="secondary">{item.year}</Badge>
              <Badge variant="outline">{adaCategoryLabel[item.category]}</Badge>
            </div>
            <h1 className="font-display text-[24px] font-bold tracking-tight md:text-[28px]">
              {item.name}
            </h1>
            <p className="mt-1 text-[14px] text-muted-foreground">
              {item.developer} · {item.platforms} · {media.length} 張截圖
            </p>
          </div>
        </div>

        <div className="mb-7 flex flex-wrap gap-3">
          {media.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              className="shot-frame shot-thumb relative shrink-0 p-1.5 text-left transition hover:-translate-y-0.5 hover:shadow-lift"
              onClick={() => {
                setMediaIndex(index)
                setOpen(true)
              }}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                className="shot-img rounded-[10px]"
              />
              <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white">
                {index + 1}/{media.length}
              </span>
            </button>
          ))}
        </div>

        <div className="max-w-3xl">
          <section className="rounded-2xl border border-border/80 bg-white/80 p-4 md:p-5">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
              為什麼獲獎
            </p>
            <p className="text-[15px] leading-relaxed md:text-[16px]">{item.whyWon}</p>
            <a
              className="mt-3 inline-flex min-h-10 items-center text-[14px] font-semibold text-signal-deep hover:underline"
              href={item.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Apple 官方來源 →
            </a>
          </section>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <section className="rounded-2xl border border-border/80 bg-white/80 p-4">
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                產品
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-muted-foreground">
                {item.productTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-border/80 bg-white/80 p-4">
              <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                設計
              </p>
              <ul className="space-y-2 text-[14px] leading-relaxed text-muted-foreground">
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
