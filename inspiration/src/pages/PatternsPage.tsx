import { useMemo, useState } from "react"

import { ScreenCard } from "@/components/gallery/ScreenCard"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { boardsByCategory, categoryMeta, type Category } from "@/data/boards"

const filters: Array<{ id: "all" | Category; label: string }> = [
  { id: "all", label: "全部" },
  { id: "onboarding", label: categoryMeta.onboarding.labelZh },
  { id: "product", label: categoryMeta.product.labelZh },
  { id: "style", label: categoryMeta.style.labelZh },
]

export function PatternsPage() {
  const [filter, setFilter] = useState<"all" | Category>("all")
  const visible = useMemo(() => boardsByCategory(filter), [filter])

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="ipad-shell px-5 pb-8 pt-5 safe-px md:px-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h1 className="font-display text-[22px] font-semibold tracking-tight">模式</h1>
          <p className="text-[14px] text-muted-foreground">{visible.length}</p>
        </div>

        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as "all" | Category)}
          className="mb-6"
        >
          <TabsList aria-label="靈感分類" className="gap-2">
            {filters.map((item) => (
              <TabsTrigger key={item.id} value={item.id} className="touch-target px-4 text-[15px]">
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <section className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
          {visible.map((board, index) => (
            <ScreenCard key={board.id} board={board} index={index} />
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
