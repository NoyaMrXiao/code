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
        "sticky top-0 z-40 border-b border-transparent bg-[#f2f3f5]/85 safe-pt backdrop-blur-xl transition-colors",
        scrolled && "border-border/80 bg-[#f2f3f5]/95",
      )}
    >
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-4 safe-px md:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-[11px] font-bold tracking-tight text-white">
            圖
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight">圖念</span>
          <span className="hidden text-[12px] text-muted-foreground sm:inline">
            Shots · ADA inspired
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-[13px]" aria-label="主要導覽">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                "rounded-full px-3 py-1.5 text-muted-foreground transition hover:bg-black/5 hover:text-foreground",
                isActive && "bg-white text-foreground shadow-sm",
              )
            }
          >
            Explore
          </NavLink>
          <NavLink
            to="/boards/onboarding-welcome"
            className={({ isActive }) =>
              cn(
                "hidden rounded-full px-3 py-1.5 text-muted-foreground transition hover:bg-black/5 hover:text-foreground sm:inline",
                isActive && "bg-white text-foreground shadow-sm",
              )
            }
          >
            Onboarding
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
