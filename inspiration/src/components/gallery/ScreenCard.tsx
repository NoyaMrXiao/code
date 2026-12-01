import { Link } from "react-router-dom"

import { BoardMock } from "@/components/phone/mocks"
import { Badge } from "@/components/ui/badge"
import type { Board } from "@/data/boards"
import { cn } from "@/lib/utils"

type ScreenCardProps = {
  board: Board
  index?: number
}

export function ScreenCard({ board, index = 0 }: ScreenCardProps) {
  return (
    <Link
      to={`/boards/${board.slug}`}
      className="group block animate-fade-up outline-none"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-[#e8eaee] p-5 transition duration-300",
          "gallery-dot ring-1 ring-black/[0.04]",
          "group-hover:-translate-y-1 group-hover:shadow-lift group-hover:ring-black/10",
          "group-focus-visible:ring-2 group-focus-visible:ring-signal",
        )}
      >
        <div className="mx-auto flex justify-center [&_.shadow-phone]:shadow-[0_14px_28px_rgba(15,18,28,0.16)]">
          <div className="w-[168px] scale-[0.92] origin-top sm:w-[180px] sm:scale-100">
            <BoardMock mock={board.mock} />
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-1.5 px-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[14px] font-semibold tracking-tight text-foreground">
            {board.title}
          </h3>
        </div>
        <p className="line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
          {board.summary}
        </p>
        <div className="flex flex-wrap gap-1 pt-0.5">
          {board.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Link>
  )
}
