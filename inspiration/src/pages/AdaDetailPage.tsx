import { useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"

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
      <div className="ipad-shell grid gap-8 px-5 pb-10 pt-6 safe-px md:px-8 lg:grid-cols-[minmax(360px,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-10">
        <aside className="space-y-4 lg:sticky lg:top-[88px]">
          {media.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              className="shot-frame relative block w-full p-3 text-left md:p-4"
              onClick={() => {
                setMediaIndex(index)
                setOpen(true)
              }}
            >
              <img src={shot.src} alt={shot.alt} className="shot-img rounded-[16px]" />
              <span className="pointer-events-none absolute bottom-6 right-6">
                <ZoomHint />
              </span>
            </button>
          ))}
          <p className="px-1 text-[13px] text-muted-foreground">
            點圖放大 · 點空白關閉 · 專為 iPad 觸控
          </p>
        </aside>

        <div className="min-w-0">
          <nav className="mb-4 flex flex-wrap items-center gap-2 text-[14px] text-muted-foreground">
            <Link to="/ada" className="touch-target inline-flex items-center hover:text-foreground">
              ADA 整理
            </Link>
            <span>/</span>
            <span>{item.year}</span>
            <span>/</span>
            <span className="text-foreground">{item.name}</span>
          </nav>

          <div className="mb-3 flex flex-wrap gap-2">
            <Badge variant="secondary">{item.year}</Badge>
            <Badge variant="outline">{adaCategoryLabel[item.category]}</Badge>
            <Badge variant="outline">{item.kind === "app" ? "App" : "Game"}</Badge>
          </div>

          <h1 className="font-display text-[34px] font-bold tracking-tight md:text-[42px]">
            {item.name}
          </h1>
          <p className="mt-2 text-[16px] text-muted-foreground">
            {item.developer} · {item.platforms}
          </p>

          <section className="mt-7 rounded-3xl border border-border/80 bg-white/80 p-6 md:p-7">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
              為什麼獲獎
            </p>
            <p className="text-[17px] leading-relaxed text-foreground md:text-[18px]">
              {item.whyWon}
            </p>
            <a
              className="mt-4 inline-flex min-h-11 items-center text-[15px] font-semibold text-signal-deep hover:underline"
              href={item.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              查看 Apple 官方來源 →
            </a>
          </section>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <section className="rounded-3xl border border-border/80 bg-white/80 p-6">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                產品借鑑
              </p>
              <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground md:text-[16px]">
                {item.productTakeaways.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/35" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-3xl border border-border/80 bg-white/80 p-6">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                設計借鑑
              </p>
              <ul className="space-y-3 text-[15px] leading-relaxed text-muted-foreground md:text-[16px]">
                {item.designTakeaways.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/35" />
                    <span>{point}</span>
                  </li>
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
