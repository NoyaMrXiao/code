import { Link } from "react-router-dom"

import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
  to?: string
}

export function Logo({ className, to = "/" }: LogoProps) {
  return (
    <Link to={to} className={cn("inline-flex items-center gap-2.5", className)} aria-label="圖念首頁">
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <rect width="64" height="64" rx="14" fill="#141820" />
        <rect x="14" y="12" width="36" height="40" rx="8" fill="#EEF2F7" />
        <rect x="20" y="18" width="24" height="16" rx="3" fill="#2F6BFD" />
        <rect x="20" y="38" width="14" height="3" rx="1.5" fill="#C5CCD8" />
        <rect x="20" y="44" width="20" height="3" rx="1.5" fill="#C5CCD8" />
      </svg>
      <span className="font-display text-[17px] font-bold tracking-tight text-ink">圖念</span>
    </Link>
  )
}
