import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type PhoneFrameProps = {
  children: ReactNode
  className?: string
  screenClassName?: string
}

export function PhoneFrame({ children, className, screenClassName }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[280px] aspect-[9/19.4] rounded-[36px] bg-[#111318] p-[10px] shadow-phone",
        className,
      )}
    >
      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-[28px] bg-[#f4f5f7] font-sans",
          screenClassName,
        )}
      >
        <div className="absolute left-1/2 top-2 z-10 h-6 w-[84px] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  )
}

export function StatusBar() {
  return (
    <div className="flex justify-between px-4 pb-1 pt-3 text-[11px] font-semibold text-black">
      <span>9:41</span>
      <span className="tracking-tight">●●●</span>
    </div>
  )
}

export function ListRow({
  title,
  subtitle,
  tone = "teal",
  trailing,
}: {
  title: string
  subtitle: string
  tone?: "teal" | "orange" | "blue" | "green"
  trailing?: ReactNode
}) {
  const tones = {
    teal: "from-[#7ec8c0] to-[#5b8def]",
    orange: "from-[#f3c78d] to-[#ef8f6d]",
    blue: "from-[#9bb7f0] to-[#6f8fe0]",
    green: "from-[#9ad0c2] to-[#5aa89a]",
  }

  return (
    <div className="flex items-center gap-2.5 border-b border-black/[0.06] py-2.5 last:border-b-0">
      <div className={cn("h-9 w-9 shrink-0 rounded-[9px] bg-gradient-to-br", tones[tone])} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold text-black">{title}</div>
        <div className="truncate text-[11px] text-[#8e8e93]">{subtitle}</div>
      </div>
      {trailing}
    </div>
  )
}
