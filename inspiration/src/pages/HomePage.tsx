import { useMemo, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { boards, type BoardFilter } from "@/data/boards"

const filters: Array<{ id: "all" | BoardFilter; label: string }> = [
  { id: "all", label: "全部" },
  { id: "structure", label: "結構" },
  { id: "flow", label: "流程" },
  { id: "content", label: "內容" },
  { id: "gesture", label: "手勢" },
]

const thumbTone: Record<string, string> = {
  navigation: "from-[#f7f8fa] to-[#e8eef5]",
  sheets: "from-[#cfd8e3] to-white",
  onboarding: "from-[#dff0ec] to-[#f4f7fb]",
  lists: "from-white to-[#e9eef4]",
  search: "from-[#eef2f7] to-[#dce8e4]",
  gestures: "from-[#d7e8f4] to-[#f0f4f8]",
}

export function HomePage() {
  const [filter, setFilter] = useState<"all" | BoardFilter>("all")

  const visible = useMemo(() => {
    if (filter === "all") return boards
    return boards.filter((board) => board.filters.includes(filter))
  }, [filter])

  return (
    <div>
      <SiteHeader />

      <section className="relative flex min-h-[min(92dvh,920px)] items-end overflow-hidden px-5 pb-14 pt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 animate-atmosphere-drift bg-[radial-gradient(ellipse_80%_55%_at_70%_30%,rgba(31,138,122,0.22),transparent_60%),radial-gradient(ellipse_60%_50%_at_20%_40%,rgba(90,140,190,0.28),transparent_65%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(21,32,43,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(21,32,43,0.035)_1px,transparent_1px)] bg-[length:48px_48px] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.55),transparent_85%)]"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1120px]">
          <p className="mb-[18px] animate-rise-in font-display text-[clamp(4.2rem,14vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.06em]">
            圖念
          </p>
          <h1 className="mb-3.5 max-w-[18ch] animate-rise-in font-serif text-[clamp(1.35rem,3.2vw,2rem)] font-medium leading-snug [animation-delay:80ms]">
            把 App 畫面變成可思考的靈感。
          </h1>
          <p className="mb-7 max-w-[38ch] animate-rise-in text-[1.05rem] text-muted-foreground [animation-delay:160ms]">
            收集 iOS 與產品介面中的關鍵圖式，拆成產品判斷與設計判斷，讓你在 iPad
            上隨時翻看、對照、延伸。
          </p>
          <div className="flex flex-wrap gap-3 animate-rise-in [animation-delay:240ms]">
            <Button asChild>
              <a href="#gallery">瀏覽靈感板</a>
            </Button>
            <Button asChild variant="secondary">
              <a href="#method">看怎麼用</a>
            </Button>
          </div>
        </div>
      </section>

      <main>
        <section id="gallery" className="mx-auto w-full max-w-[1120px] px-5 pb-6 pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] tracking-tight">
              靈感板
            </h2>
            <p className="max-w-[42ch] text-muted-foreground">
              每張板都有可互動的介面示意，以及產品／設計雙向筆記。
            </p>
          </div>

          <Tabs
            value={filter}
            onValueChange={(value) => setFilter(value as "all" | BoardFilter)}
          >
            <TabsList aria-label="篩選靈感類型">
              {filters.map((item) => (
                <TabsTrigger key={item.id} value={item.id}>
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="mt-5 grid gap-3.5">
            {visible.map((board) => (
              <Link
                key={board.id}
                to={`/boards/${board.slug}`}
                className="group grid grid-cols-[88px_1fr_auto] items-center gap-4 rounded-[18px] border border-transparent bg-white/55 p-4 transition hover:-translate-y-0.5 hover:border-seafoam/35 hover:bg-white/90 md:grid-cols-[104px_1fr_auto] md:p-5"
              >
                <div
                  className={`relative h-[88px] w-[88px] overflow-hidden rounded-[14px] bg-gradient-to-br md:h-[104px] md:w-[104px] ${thumbTone[board.mock]}`}
                >
                  <div className="absolute left-1/2 top-2.5 h-[74px] w-[42px] -translate-x-1/2 rounded-lg border-2 border-[#1c2430] bg-white shadow-md" />
                </div>
                <div>
                  <h3 className="mb-1 font-display text-[1.15rem] tracking-tight">
                    {board.title}
                  </h3>
                  <p className="text-[0.92rem] text-muted-foreground">{board.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {board.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
                <ArrowRight className="size-5 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-seafoam" />
              </Link>
            ))}
          </div>
        </section>

        <section id="method" className="mx-auto w-full max-w-[1120px] px-5 pb-10 pt-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] tracking-tight">
              怎麼用這本靈感簿
            </h2>
            <p className="max-w-[42ch] text-muted-foreground">
              圖念不是截圖倉庫，而是把畫面變成可決策的思考材料。
            </p>
          </div>
          <div className="grid gap-[18px] md:grid-cols-2">
            <article className="border-t border-border/80 pt-3.5">
              <h3 className="mb-2 font-display text-[1.25rem] tracking-tight">產品思考</h3>
              <ul className="list-disc space-y-1.5 pl-5 font-serif text-[1.02rem] text-muted-foreground">
                <li>這個畫面在解決哪個任務？用戶當下的意圖是什麼？</li>
                <li>為什麼選這個入口／層級，而不是另一種路徑？</li>
                <li>成功標準是什麼：更快完成、更少錯誤，還是更高探索？</li>
              </ul>
            </article>
            <article className="border-t border-border/80 pt-3.5">
              <h3 className="mb-2 font-display text-[1.25rem] tracking-tight">設計思考</h3>
              <ul className="list-disc space-y-1.5 pl-5 font-serif text-[1.02rem] text-muted-foreground">
                <li>視覺層級如何引導視線與手指？</li>
                <li>間距、對比、材質（模糊玻璃、Sheet）如何傳遞狀態？</li>
                <li>哪些模式符合 iOS HIG，哪些是產品刻意偏離？</li>
              </ul>
            </article>
          </div>
        </section>
      </main>

      <Separator className="mx-auto max-w-[1120px]" />
      <SiteFooter />
    </div>
  )
}
