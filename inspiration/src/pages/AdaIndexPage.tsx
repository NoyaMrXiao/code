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
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
    >
      <div className="shot-frame gallery-dot p-3 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lift md:p-4">
        <img
          src={cover}
          alt={`${item.name} 完整介面截圖`}
          className="shot-img rounded-[16px]"
          loading="lazy"
        />
      </div>
      <div className="mt-3 space-y-1.5 px-1">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{item.year}</Badge>
          <Badge variant="outline">{adaCategoryLabel[item.category]}</Badge>
        </div>
        <h3 className="font-display text-[16px] font-semibold tracking-tight">{item.name}</h3>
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
      <main className="ipad-shell px-5 pb-8 pt-5 safe-px md:px-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h1 className="font-display text-[22px] font-semibold tracking-tight">獲獎</h1>
          <p className="text-[14px] text-muted-foreground">{list.length}</p>
        </div>

        <Tabs
          value={String(year)}
          onValueChange={(value) =>
            setYear(value === "all" ? "all" : (Number(value) as (typeof adaYears)[number]))
          }
          className="mb-6"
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

        <section className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
          {list.map((item) => (
            <WinnerCard key={item.id} item={item} />
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
