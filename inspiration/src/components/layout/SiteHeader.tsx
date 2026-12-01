import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"

import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-transparent bg-[#eef3f7]/72 px-5 py-3.5 safe-pt backdrop-blur-xl transition-colors",
        scrolled && "border-border/70 bg-[#eef3f7]/90",
      )}
    >
      <Link to="/" className="flex items-baseline gap-2.5 font-display font-bold tracking-tight">
        <span className="text-[1.35rem]">圖念</span>
        <span className="text-[0.78rem] font-medium uppercase tracking-[0.04em] text-muted-foreground">
          Atelier
        </span>
      </Link>
      <nav className="flex flex-wrap justify-end gap-1.5" aria-label="主要導覽">
        <NavLink
          to="/#gallery"
          className="rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:bg-seafoam/10 hover:text-seafoam-deep"
        >
          靈感
        </NavLink>
        <NavLink
          to="/#method"
          className="rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:bg-seafoam/10 hover:text-seafoam-deep"
        >
          方法
        </NavLink>
        <NavLink
          to="/boards/navigation"
          className={({ isActive }) =>
            cn(
              "rounded-full px-3 py-2 text-sm text-muted-foreground transition hover:bg-seafoam/10 hover:text-seafoam-deep",
              isActive && "bg-seafoam/10 text-seafoam-deep",
            )
          }
        >
          開始閱讀
        </NavLink>
      </nav>
    </header>
  )
}
