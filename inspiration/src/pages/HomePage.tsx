import { useMemo, useState } from "react"

import { ScreenCard } from "@/components/gallery/ScreenCard"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  boardsByCategory,
  categoryMeta,
  type Category,
} from "@/data/boards"

const filters: Array<{ id: "all" | Category; label: string }> = [
  { id: "all", label: "全部" },
  { id: "onboarding", label: categoryMeta.onboarding.labelZh },
  { id: "product", label: categoryMeta.product.labelZh },
  { id: "style", label: categoryMeta.style.labelZh },
]

export function HomePage() {
  const [filter, setFilter] = useState<"all" | Category>("all")
  const visible = useMemo(() => boardsByCategory(filter), [filter])

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1280px] px-4 pt-5 md:px-6">
        <div className="mb-5 flex flex-col gap-4 border-b border-border/70 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-1 font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              圖念 · Apple Design Award inspired
            </p>
            <h1 className="font-display text-[28px] font-bold tracking-tight text-ink md:text-[32px]">
              截圖靈感庫
            </h1>
            <p className="mt-1.5 max-w-[52ch] text-[14px] leading-relaxed text-muted-foreground">
              Onboarding、產品參考、設計風格，以及近五年 Apple Design Awards
              獲獎整理：完整截圖可放大，並標註為什麼獲獎。
            </p>
            <a
              href="#/ada"
              className="mt-3 inline-flex text-[13px] font-semibold text-signal-deep hover:underline"
            >
              先看 ADA 近五年獲獎整理 →
            </a>
          </div>
          <p className="shrink-0 text-[13px] text-muted-foreground">{visible.length} shots</p>
        </div>

        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as "all" | Category)}
          className="mb-6"
        >
          <TabsList aria-label="靈感分類">
            {filters.map((item) => (
              <TabsTrigger key={item.id} value={item.id}>
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {filter !== "all" && (
          <p className="mb-5 text-[13px] text-muted-foreground">
            {categoryMeta[filter].blurb}
          </p>
        )}

        <section
          aria-label="靈感截圖網格"
          className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4"
        >
          {visible.map((board, index) => (
            <ScreenCard key={board.id} board={board} index={index} />
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
