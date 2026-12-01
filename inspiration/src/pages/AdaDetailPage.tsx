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
    alt: `${item.name} 完整截圖 ${index + 1}`,
  }))

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 pb-10 pt-5 md:px-6 lg:grid-cols-[minmax(280px,420px)_minmax(0,1fr)] lg:items-start">
        <aside className="space-y-3 lg:sticky lg:top-[72px]">
          {media.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              className="relative block w-full rounded-2xl bg-[#e8eaee] p-3 ring-1 ring-black/[0.05]"
              onClick={() => {
                setMediaIndex(index)
                setOpen(true)
              }}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                className="mx-auto block h-auto w-full rounded-[18px] object-contain"
              />
              <span className="pointer-events-none absolute bottom-5 right-5">
                <ZoomHint />
              </span>
            </button>
          ))}
        </aside>

        <div>
          <nav className="mb-4 flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground">
            <Link to="/ada" className="hover:text-foreground">
              ADA 整理
            </Link>
            <span>/</span>
            <span>{item.year}</span>
            <span>/</span>
            <span className="text-foreground">{item.name}</span>
          </nav>

          <div className="mb-3 flex flex-wrap gap-1.5">
            <Badge variant="secondary">{item.year}</Badge>
            <Badge variant="outline">{adaCategoryLabel[item.category]}</Badge>
            <Badge variant="outline">{item.kind === "app" ? "App" : "Game"}</Badge>
          </div>

          <h1 className="font-display text-[30px] font-bold tracking-tight md:text-[36px]">
            {item.name}
          </h1>
          <p className="mt-1 text-[14px] text-muted-foreground">
            {item.developer} · {item.platforms}
          </p>

          <section className="mt-6 rounded-2xl border border-border/80 bg-white/70 p-5">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
              為什麼獲獎
            </p>
            <p className="text-[15px] leading-relaxed text-foreground">{item.whyWon}</p>
            <a
              className="mt-3 inline-block text-[13px] font-semibold text-signal-deep hover:underline"
              href={item.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              查看 Apple 官方來源 →
            </a>
          </section>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-border/80 bg-white/70 p-5">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                產品借鑑
              </p>
              <ul className="space-y-2 text-[14px] text-muted-foreground">
                {item.productTakeaways.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-border/80 bg-white/70 p-5">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                設計借鑑
              </p>
              <ul className="space-y-2 text-[14px] text-muted-foreground">
                {item.designTakeaways.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <p className="mt-6 text-[12px] text-muted-foreground">
            截圖為依公開獲獎敘述重建的完整畫面示意，便於 iPad 瀏覽與放大對照；非正式 App Store
            截圖轉載。
          </p>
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
