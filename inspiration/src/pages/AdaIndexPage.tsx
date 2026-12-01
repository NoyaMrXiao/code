import { useMemo, useState } from "react"
import { Link } from "react-router-dom"

import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  adaByYear,
  adaCategoryLabel,
  adaYears,
  type AdaWinner,
} from "@/data/adaWinners"

function WinnerCard({ item }: { item: AdaWinner }) {
  const cover = item.shots[0]
  return (
    <Link
      to={`/ada/${item.slug}`}
      className="group block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
    >
      <div className="shot-frame gallery-dot p-3 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lift md:p-4">
        <img
          src={cover}
          alt={`${item.name} 完整介面截圖`}
          className="shot-img rounded-[16px]"
          loading="lazy"
        />
      </div>
      <div className="mt-3 space-y-2 px-1">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{item.year}</Badge>
          <Badge variant="outline">{adaCategoryLabel[item.category]}</Badge>
        </div>
        <h3 className="font-display text-[17px] font-semibold tracking-tight md:text-[18px]">
          {item.name}
        </h3>
        <p className="text-[13px] text-muted-foreground">{item.developer}</p>
        <p className="line-clamp-2 text-[14px] leading-relaxed text-muted-foreground">
          {item.whyWon}
        </p>
      </div>
    </Link>
  )
}

export function AdaIndexPage() {
  const [year, setYear] = useState<"all" | (typeof adaYears)[number]>("all")
  const list = useMemo(() => adaByYear(year), [year])

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="ipad-shell px-5 pb-8 pt-6 safe-px md:px-8">
        <div className="mb-6 flex flex-col gap-4 border-b border-border/70 pb-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              iPad · Apple Design Awards
            </p>
            <h1 className="font-display text-[32px] font-bold tracking-tight md:text-[40px]">
              近五年獲獎整理
            </h1>
            <p className="mt-2 max-w-[54ch] text-[16px] leading-relaxed text-muted-foreground">
              大圖優先、單手可點。每張都是完整介面截圖，點進去可放大；右側／下方說明為什麼獲獎。
            </p>
          </div>
          <p className="text-[15px] text-muted-foreground">{list.length} 個作品</p>
        </div>

        <Tabs
          value={String(year)}
          onValueChange={(value) =>
            setYear(value === "all" ? "all" : (Number(value) as (typeof adaYears)[number]))
          }
          className="mb-7"
        >
          <TabsList aria-label="年份篩選" className="gap-2">
            <TabsTrigger value="all" className="touch-target px-4 text-[15px]">
              全部
            </TabsTrigger>
            {adaYears.map((y) => (
              <TabsTrigger key={y} value={String(y)} className="touch-target px-4 text-[15px]">
                {y}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <section className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 xl:grid-cols-3">
          {list.map((item) => (
            <WinnerCard key={item.id} item={item} />
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
