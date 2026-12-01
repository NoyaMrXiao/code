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
      className="group block animate-fade-up rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
    >
      <div className="rounded-2xl bg-[#e7e9ee] p-3 ring-1 ring-black/[0.05] transition group-hover:-translate-y-1 group-hover:shadow-lift gallery-dot">
        <img
          src={cover}
          alt={`${item.name} 完整截圖示意`}
          className="mx-auto block h-auto w-full rounded-[18px] object-contain"
          loading="lazy"
        />
      </div>
      <div className="mt-3 space-y-1.5 px-0.5">
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">{item.year}</Badge>
          <Badge variant="outline">{adaCategoryLabel[item.category]}</Badge>
          <Badge variant="outline">{item.kind === "app" ? "App" : "Game"}</Badge>
        </div>
        <h3 className="font-display text-[15px] font-semibold tracking-tight">{item.name}</h3>
        <p className="text-[12px] text-muted-foreground">{item.developer}</p>
        <p className="line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">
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
      <main className="mx-auto w-full max-w-[1280px] px-4 pt-5 md:px-6">
        <div className="mb-5 border-b border-border/70 pb-4">
          <p className="mb-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Apple Design Awards
          </p>
          <h1 className="font-display text-[28px] font-bold tracking-tight md:text-[32px]">
            近五年獲獎整理
          </h1>
          <p className="mt-2 max-w-[60ch] text-[14px] leading-relaxed text-muted-foreground">
            收錄 2021–2025 代表性獲獎 App：完整截圖（可放大）＋官方獲獎理由摘要＋產品／設計可借鑑點。
            截圖為教學重建示意，方便對照思考，非 App Store 官方素材複製。
          </p>
        </div>

        <Tabs
          value={String(year)}
          onValueChange={(value) =>
            setYear(value === "all" ? "all" : (Number(value) as (typeof adaYears)[number]))
          }
          className="mb-6"
        >
          <TabsList aria-label="年份篩選">
            <TabsTrigger value="all">全部</TabsTrigger>
            {adaYears.map((y) => (
              <TabsTrigger key={y} value={String(y)}>
                {y}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <p className="mb-5 text-[13px] text-muted-foreground">{list.length} winners curated</p>

        <section className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {list.map((item) => (
            <WinnerCard key={item.id} item={item} />
          ))}
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
