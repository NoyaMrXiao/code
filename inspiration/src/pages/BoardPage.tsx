import { useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"

import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { MediaLightbox, ZoomHint } from "@/components/media/MediaLightbox"
import { Badge } from "@/components/ui/badge"
import { categoryMeta, getAdjacentBoards, getBoard } from "@/data/boards"

export function BoardPage() {
  const { slug = "" } = useParams()
  const board = getBoard(slug)
  const [open, setOpen] = useState(false)
  const [mediaIndex, setMediaIndex] = useState(0)

  if (!board) {
    return <Navigate to="/" replace />
  }

  const { prev, next } = getAdjacentBoards(board.slug)
  const meta = categoryMeta[board.category]

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 pb-10 pt-5 md:px-6 lg:grid-cols-[minmax(280px,420px)_minmax(0,1fr)] lg:items-start">
        <aside className="lg:sticky lg:top-[72px]">
          <div className="space-y-3">
            {board.media.map((item, index) => (
              <button
                key={`${item.src}-${index}`}
                type="button"
                className="group relative block w-full overflow-hidden rounded-2xl bg-[#e8eaee] p-3 ring-1 ring-black/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                onClick={() => {
                  setMediaIndex(index)
                  setOpen(true)
                }}
              >
                {item.type === "video" ? (
                  <video
                    className="aspect-[9/19] w-full rounded-[18px] object-cover"
                    src={item.src}
                    poster={item.poster}
                    muted
                    playsInline
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="aspect-[9/19] w-full rounded-[18px] object-cover"
                  />
                )}
                <span className="pointer-events-none absolute bottom-5 right-5 opacity-90 transition group-hover:opacity-100">
                  <ZoomHint />
                </span>
              </button>
            ))}
          </div>
        </aside>

        <div>
          <nav className="mb-4 flex items-center gap-2 text-[12px] text-muted-foreground" aria-label="麵包屑">
            <Link to="/" className="hover:text-foreground">
              Explore
            </Link>
            <span>/</span>
            <span>{meta.labelZh}</span>
            <span>/</span>
            <span className="text-foreground">{board.title}</span>
          </nav>

          <div className="mb-3 flex flex-wrap gap-1.5">
            <Badge variant="secondary">{meta.labelZh}</Badge>
            {board.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="font-display text-[30px] font-bold tracking-tight text-ink md:text-[36px]">
            {board.title}
          </h1>
          <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-muted-foreground">
            {board.description}
          </p>
          <p className="mt-3 text-[13px] text-muted-foreground">
            靈感來源：{board.inspiredBy}
          </p>
          <p className="mt-1 text-[12px] text-muted-foreground/80">
            畫面為教學重建示意，非官方 App Store 截圖複製。點圖可放大檢視。
          </p>

          <div className="mt-8 grid gap-6">
            <section className="rounded-2xl border border-border/80 bg-white/70 p-5">
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                Product
              </p>
              <h2 className="mb-3 font-display text-[18px] font-semibold tracking-tight">
                {board.product.title}
              </h2>
              <ul className="space-y-2 text-[14px] leading-relaxed text-muted-foreground">
                {board.product.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-[#f4f6fa] px-4 py-3 text-[13px] leading-relaxed text-foreground">
                {board.product.prompt}
              </div>
            </section>

            <section className="rounded-2xl border border-border/80 bg-white/70 p-5">
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-deep">
                Design
              </p>
              <h2 className="mb-3 font-display text-[18px] font-semibold tracking-tight">
                {board.design.title}
              </h2>
              <ul className="space-y-2 text-[14px] leading-relaxed text-muted-foreground">
                {board.design.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-[#f4f6fa] px-4 py-3 text-[13px] leading-relaxed text-foreground">
                {board.design.prompt}
              </div>
            </section>
          </div>

          <nav
            className="mt-8 flex flex-wrap justify-between gap-3 border-t border-border/70 pt-5 text-[13px] font-semibold"
            aria-label="相鄰靈感"
          >
            {prev ? (
              <Link to={`/boards/${prev.slug}`} className="text-muted-foreground hover:text-foreground">
                ← {prev.title}
              </Link>
            ) : (
              <Link to="/" className="text-muted-foreground hover:text-foreground">
                ← Explore
              </Link>
            )}
            {next ? (
              <Link to={`/boards/${next.slug}`} className="text-muted-foreground hover:text-foreground">
                {next.title} →
              </Link>
            ) : (
              <Link to="/" className="text-muted-foreground hover:text-foreground">
                Back to grid →
              </Link>
            )}
          </nav>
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
