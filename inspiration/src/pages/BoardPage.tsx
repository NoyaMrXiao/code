import { Link, Navigate, useParams } from "react-router-dom"

import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { BoardMock } from "@/components/phone/mocks"
import { getAdjacentBoards, getBoard } from "@/data/boards"

export function BoardPage() {
  const { slug = "" } = useParams()
  const board = getBoard(slug)

  if (!board) {
    return <Navigate to="/" replace />
  }

  const { prev, next } = getAdjacentBoards(board.slug)

  return (
    <div>
      <SiteHeader />

      <header className="mx-auto w-full max-w-[1120px] px-5 pb-2 pt-7">
        <nav className="mb-[18px] flex items-center gap-2 text-sm text-muted-foreground" aria-label="麵包屑">
          <Link to="/" className="hover:text-seafoam-deep">
            圖念
          </Link>
          <span>/</span>
          <span>{board.title}</span>
        </nav>
        <h1 className="mb-2.5 font-display text-[clamp(2rem,5vw,3.2rem)] leading-[1.05] tracking-tight">
          {board.title}
        </h1>
        <p className="mb-2 max-w-[52ch] font-serif text-[1.1rem] text-muted-foreground">
          {board.description}
        </p>
      </header>

      <div className="mx-auto grid w-full max-w-[1120px] gap-7 px-5 pb-14 pt-5 lg:grid-cols-[minmax(280px,360px)_1fr] lg:items-start">
        <div className="flex justify-center lg:sticky lg:top-[84px]">
          <BoardMock mock={board.mock} />
        </div>

        <div className="grid gap-[22px]">
          <section className="animate-rise-in border-t border-border/80 pt-1">
            <span className="mb-1.5 inline-block text-xs font-bold uppercase tracking-[0.08em] text-seafoam-deep">
              產品思考
            </span>
            <h2 className="mb-2.5 font-display text-[1.45rem] tracking-tight">
              {board.product.title}
            </h2>
            <ul className="list-disc space-y-2 pl-5 font-serif text-[1.05rem] text-muted-foreground">
              {board.product.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="mt-3.5 border-l-[3px] border-seafoam bg-seafoam/10 px-4 py-3.5 font-serif text-foreground">
              {board.product.prompt}
            </div>
          </section>

          <section className="animate-rise-in border-t border-border/80 pt-1 [animation-delay:80ms]">
            <span className="mb-1.5 inline-block text-xs font-bold uppercase tracking-[0.08em] text-seafoam-deep">
              設計思考
            </span>
            <h2 className="mb-2.5 font-display text-[1.45rem] tracking-tight">
              {board.design.title}
            </h2>
            <ul className="list-disc space-y-2 pl-5 font-serif text-[1.05rem] text-muted-foreground">
              {board.design.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="mt-3.5 border-l-[3px] border-seafoam bg-seafoam/10 px-4 py-3.5 font-serif text-foreground">
              {board.design.prompt}
            </div>
          </section>

          <nav
            className="mt-7 flex flex-wrap justify-between gap-3 border-t border-border/80 pt-[18px] font-semibold text-seafoam-deep"
            aria-label="相鄰靈感"
          >
            {prev ? (
              <Link to={`/boards/${prev.slug}`}>← {prev.title}</Link>
            ) : (
              <Link to="/#gallery">← 全部靈感</Link>
            )}
            {next ? (
              <Link to={`/boards/${next.slug}`}>下一則：{next.title} →</Link>
            ) : (
              <Link to="/#gallery">回到靈感列表 →</Link>
            )}
          </nav>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
