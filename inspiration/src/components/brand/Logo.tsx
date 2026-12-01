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
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <rect width="64" height="64" rx="16" fill="#141820" />
        <path
          d="M18 22.5c0-2.5 2-4.5 4.5-4.5H36c4.4 0 8 3.6 8 8v1.2c0 2.1-1.1 4-2.8 5.1L28.5 42.2c-.7.5-1.6.5-2.3 0L16.8 35.8A6 6 0 0 1 14 30.9V27c0-2.5 2-4.5 4-4.5Z"
          fill="#EEF2F7"
        />
        <circle cx="28" cy="28" r="4.2" fill="#2F6BFD" />
        <path
          d="M38.5 44.5h11.5"
          stroke="#8B93A3"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M38.5 50h7.5"
          stroke="#5C6575"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-[17px] font-bold tracking-tight text-ink">圖念</span>
    </Link>
  )
}
