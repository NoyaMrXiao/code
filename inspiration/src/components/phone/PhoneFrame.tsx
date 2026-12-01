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
        "relative w-full max-w-[320px] animate-phone-in aspect-[9/19.5] rounded-[42px] bg-[#1c2430] p-3 shadow-[0_24px_60px_rgba(21,32,43,0.12)]",
        className,
      )}
    >
      <div
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-[32px] bg-[#f2f4f7] font-sans",
          screenClassName,
        )}
      >
        <div className="absolute left-1/2 top-2.5 z-10 h-7 w-24 -translate-x-1/2 rounded-[18px] bg-black" />
        {children}
      </div>
    </div>
  )
}

export function StatusBar() {
  return (
    <div className="flex justify-between px-[18px] pb-1.5 pt-3.5 text-xs font-semibold text-black">
      <span>9:41</span>
      <span>●●●</span>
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
    <div className="flex items-center gap-3 border-b border-black/5 py-3 last:border-b-0">
      <div className={cn("h-10 w-10 rounded-[10px] bg-gradient-to-br", tones[tone])} />
      <div className="min-w-0 flex-1">
        <div className="font-semibold text-[15px] text-black">{title}</div>
        <div className="text-[13px] text-[#8e8e93]">{subtitle}</div>
      </div>
      {trailing}
    </div>
  )
}
