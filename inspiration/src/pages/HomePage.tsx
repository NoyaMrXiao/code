import { useMemo, useState } from "react"

import { ScreenCard } from "@/components/gallery/ScreenCard"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { boards, type BoardFilter } from "@/data/boards"

const filters: Array<{ id: "all" | BoardFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "structure", label: "Structure" },
  { id: "flow", label: "Flows" },
  { id: "content", label: "Content" },
  { id: "gesture", label: "Gestures" },
]

export function HomePage() {
  const [filter, setFilter] = useState<"all" | BoardFilter>("all")

  const visible = useMemo(() => {
    if (filter === "all") return boards
    return boards.filter((board) => board.filters.includes(filter))
  }, [filter])

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1280px] px-4 pt-5 md:px-6">
        <div className="mb-5 flex flex-col gap-4 border-b border-border/70 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-1 font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              圖念 Explore
            </p>
            <h1 className="font-display text-[28px] font-bold tracking-tight text-ink md:text-[32px]">
              iOS pattern library
            </h1>
            <p className="mt-1.5 max-w-[46ch] text-[14px] leading-relaxed text-muted-foreground">
              像常見靈感站一樣先掃畫面，再點進去看產品與設計判斷。
            </p>
          </div>
          <p className="shrink-0 text-[13px] text-muted-foreground">
            {visible.length} screens
          </p>
        </div>

        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as "all" | BoardFilter)}
          className="mb-6"
        >
          <TabsList aria-label="篩選靈感類型">
            {filters.map((item) => (
              <TabsTrigger key={item.id} value={item.id}>
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <section
          aria-label="靈感畫面網格"
          className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
        >
          {visible.map((board, index) => (
            <ScreenCard key={board.id} board={board} index={index} />
          ))}
        </section>

        <section className="mt-12 grid gap-6 border-t border-border/70 py-8 md:grid-cols-2">
          <div>
            <h2 className="mb-2 font-display text-[15px] font-semibold tracking-tight">
              產品思考
            </h2>
            <ul className="space-y-1.5 text-[13px] leading-relaxed text-muted-foreground">
              <li>這個畫面在解決哪個任務？</li>
              <li>為什麼是這個入口／層級？</li>
              <li>成功標準是速度、錯誤率，還是探索？</li>
            </ul>
          </div>
          <div>
            <h2 className="mb-2 font-display text-[15px] font-semibold tracking-tight">
              設計思考
            </h2>
            <ul className="space-y-1.5 text-[13px] leading-relaxed text-muted-foreground">
              <li>視線與拇指熱區如何被引導？</li>
              <li>材質與層級如何傳遞狀態？</li>
              <li>哪些遵循 HIG，哪些是刻意偏離？</li>
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
