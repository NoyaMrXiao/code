import { useEffect, useState } from "react"
import { NavLink } from "react-router-dom"

import { Logo } from "@/components/brand/Logo"
import { cn } from "@/lib/utils"

const links = [
  { to: "/ada", label: "獲獎", end: false },
  { to: "/patterns", label: "模式", end: false },
] as const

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
        "sticky top-0 z-40 border-b border-transparent bg-[#eef0f3]/92 safe-pt backdrop-blur-xl transition-colors",
        scrolled && "border-border/70 bg-[#eef0f3]/97",
      )}
    >
      <div className="ipad-shell flex h-14 items-center justify-between gap-4 px-5 safe-px md:h-16 md:px-8">
        <Logo />
        <nav className="flex items-center gap-1 rounded-full bg-black/[0.04] p-1" aria-label="主要導覽">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "touch-target inline-flex items-center rounded-full px-4 text-[15px] font-medium text-muted-foreground transition",
                  isActive && "bg-white text-foreground shadow-sm",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
