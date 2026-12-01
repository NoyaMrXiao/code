import { Link } from "react-router-dom"

import { SiteFooter } from "@/components/layout/SiteFooter"
import { SiteHeader } from "@/components/layout/SiteHeader"

const entries = [
  {
    to: "/ada",
    title: "獲獎",
    desc: "Apple Design Awards 近五年",
  },
  {
    to: "/patterns",
    title: "模式",
    desc: "Onboarding／產品／風格",
  },
] as const

export function HomePage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="ipad-shell px-5 pb-10 pt-8 safe-px md:px-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {entries.map((entry) => (
            <Link
              key={entry.to}
              to={entry.to}
              className="flex min-h-[140px] flex-col justify-between rounded-3xl bg-white/80 p-6 ring-1 ring-black/[0.05] transition hover:-translate-y-0.5 hover:shadow-lift md:min-h-[180px] md:p-7"
            >
              <span className="font-display text-[28px] font-bold tracking-tight md:text-[32px]">
                {entry.title}
              </span>
              <span className="text-[15px] text-muted-foreground">{entry.desc}</span>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
