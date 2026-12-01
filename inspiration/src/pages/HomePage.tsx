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
      <main className="ipad-shell flex flex-1 flex-col justify-center px-5 pb-12 pt-10 safe-px md:px-8 md:pt-16">
        <div className="mx-auto grid w-full max-w-3xl gap-4 md:grid-cols-2 md:gap-5">
          {entries.map((entry) => (
            <Link
              key={entry.to}
              to={entry.to}
              className="flex min-h-[168px] flex-col justify-between rounded-[28px] bg-white/85 p-7 ring-1 ring-black/[0.05] transition duration-300 hover:-translate-y-0.5 hover:shadow-lift md:min-h-[220px] md:p-8"
            >
              <span className="font-display text-[34px] font-bold tracking-tight md:text-[40px]">
                {entry.title}
              </span>
              <span className="text-[15px] text-muted-foreground md:text-[16px]">
                {entry.desc}
              </span>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
