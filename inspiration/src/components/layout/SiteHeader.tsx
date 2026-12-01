import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"

import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-transparent bg-[#eef0f3]/90 safe-pt backdrop-blur-xl transition-colors",
        scrolled && "border-border/80 bg-[#eef0f3]/96",
      )}
    >
      <div className="ipad-shell flex h-16 items-center justify-between gap-4 px-5 safe-px md:h-[72px] md:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-[13px] font-bold text-white">
            圖
          </span>
          <span>
            <span className="block font-display text-[17px] font-bold tracking-tight md:text-[18px]">
              圖念
            </span>
            <span className="block text-[12px] text-muted-foreground">為 iPad 瀏覽優化</span>
          </span>
        </Link>

        <nav className="flex items-center gap-2 text-[15px]" aria-label="主要導覽">
          <NavLink
            to="/ada"
            className={({ isActive }) =>
              cn(
                "touch-target inline-flex items-center rounded-full px-4 py-2 text-muted-foreground transition hover:bg-black/5 hover:text-foreground",
                isActive && "bg-white text-foreground shadow-sm",
              )
            }
          >
            ADA 獲獎
          </NavLink>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                "touch-target inline-flex items-center rounded-full px-4 py-2 text-muted-foreground transition hover:bg-black/5 hover:text-foreground",
                isActive && "bg-white text-foreground shadow-sm",
              )
            }
          >
            靈感模式
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
