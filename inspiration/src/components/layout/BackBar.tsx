import { ChevronLeft } from "lucide-react"
import { Link } from "react-router-dom"

type BackBarProps = {
  to: string
  label?: string
}

export function BackBar({ to, label = "返回" }: BackBarProps) {
  return (
    <div className="mb-4">
      <Link
        to={to}
        className="touch-target inline-flex items-center gap-1 rounded-full bg-white/80 px-3 pr-4 text-[15px] font-medium text-foreground ring-1 ring-black/[0.06] transition hover:bg-white"
      >
        <ChevronLeft className="size-5" />
        {label}
      </Link>
    </div>
  )
}
