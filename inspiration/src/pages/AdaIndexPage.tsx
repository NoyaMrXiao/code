import { useMemo, useState } from "react"
import { Link } from "react-router-dom"

import { BackBar } from "@/components/layout/BackBar"
import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  adaByYear,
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
      <div className="shot-frame p-1.5 transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lift">
        <img
          src={cover}
          alt={`${item.name} 完整介面截圖`}
          className="shot-img rounded-[10px]"
          loading="lazy"
        />
      </div>
      <div className="mt-2 px-0.5">
        <p className="truncate font-display text-[14px] font-semibold tracking-tight">
          {item.name}
        </p>
        <p className="mt-0.5 text-[12px] text-muted-foreground">{item.year}</p>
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
      <main className="ipad-shell px-5 pb-8 pt-4 safe-px md:px-8">
        <BackBar to="/" label="返回首頁" />

        <Tabs
          value={String(year)}
          onValueChange={(value) =>
            setYear(value === "all" ? "all" : (Number(value) as (typeof adaYears)[number]))
          }
          className="mb-5"
        >
          <TabsList aria-label="年份篩選" className="gap-1.5">
            <TabsTrigger value="all" className="touch-target px-3 text-[14px]">
              全部
            </TabsTrigger>
            {adaYears.map((y) => (
              <TabsTrigger key={y} value={String(y)} className="touch-target px-3 text-[14px]">
                {y}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <section className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
          {list.map((item) => (
            <WinnerCard key={item.id} item={item} />
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
