import { useMemo, useState } from "react"

import { ScreenCard } from "@/components/gallery/ScreenCard"
import { BackBar } from "@/components/layout/BackBar"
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
      <main className="ipad-shell px-5 pb-8 pt-4 safe-px md:px-8">
        <BackBar to="/" label="返回首頁" />

        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as "all" | Category)}
          className="mb-5"
        >
          <TabsList aria-label="靈感分類" className="gap-1.5">
            {filters.map((item) => (
              <TabsTrigger key={item.id} value={item.id} className="touch-target px-3 text-[14px]">
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <section className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {visible.map((board, index) => (
            <ScreenCard key={board.id} board={board} index={index} />
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
