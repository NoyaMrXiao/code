import { useMemo, useState } from "react"
import { Link } from "react-router-dom"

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

      <main className="ipad-shell px-5 pb-8 pt-6 safe-px md:px-8">
        <div className="mb-6 flex flex-col gap-5 rounded-3xl bg-white/70 p-6 ring-1 ring-black/[0.04] md:flex-row md:items-end md:justify-between md:p-8">
          <div className="max-w-2xl">
            <p className="mb-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              iPad First
            </p>
            <h1 className="font-display text-[32px] font-bold tracking-tight md:text-[40px]">
              為 iPad 而生的靈感瀏覽
            </h1>
            <p className="mt-2 max-w-[48ch] text-[16px] leading-relaxed text-muted-foreground">
              大圖、完整介面、好點好放大。建議先從 Apple Design Awards 近五年獲獎整理開始。
            </p>
            <Link
              to="/ada"
              className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-ink px-5 text-[15px] font-semibold text-white"
            >
              打開 ADA 獲獎整理
            </Link>
          </div>
          <p className="text-[15px] text-muted-foreground">模式靈感 {visible.length} 張</p>
        </div>

        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as "all" | Category)}
          className="mb-7"
        >
          <TabsList aria-label="靈感分類" className="gap-2">
            {filters.map((item) => (
              <TabsTrigger key={item.id} value={item.id} className="touch-target px-4 text-[15px]">
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <section className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3">
          {visible.map((board, index) => (
            <ScreenCard key={board.id} board={board} index={index} />
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
