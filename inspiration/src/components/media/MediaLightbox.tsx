import { useEffect, useRef, useState } from "react"
import { Minus, Plus, X, ZoomIn } from "lucide-react"

import type { MediaItem } from "@/data/boards"
import { cn } from "@/lib/utils"

type MediaLightboxProps = {
  items: MediaItem[]
  index: number
  open: boolean
  onClose: () => void
  onIndexChange: (index: number) => void
}

export function MediaLightbox({
  items,
  index,
  open,
  onClose,
  onIndexChange,
}: MediaLightboxProps) {
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })
  const item = items[index]

  useEffect(() => {
    if (!open) return
    setScale(1)
    setOffset({ x: 0, y: 0 })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowRight") onIndexChange(Math.min(items.length - 1, index + 1))
      if (event.key === "ArrowLeft") onIndexChange(Math.max(0, index - 1))
    }
    window.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [open, index, items.length, onClose, onIndexChange])

  if (!open || !item) return null

  const zoomBy = (delta: number) => {
    setScale((value) => Math.min(4, Math.max(1, Number((value + delta).toFixed(2)))))
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/92 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="媒體預覽"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 safe-pt">
        <div className="min-w-0">
          <p className="truncate text-sm text-white/70">
            {index + 1} / {items.length}
          </p>
          <p className="truncate text-sm font-medium">{item.alt}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="rounded-full p-2 hover:bg-white/10"
            onClick={() => zoomBy(-0.25)}
            aria-label="縮小"
          >
            <Minus className="size-5" />
          </button>
          <button
            type="button"
            className="rounded-full p-2 hover:bg-white/10"
            onClick={() => zoomBy(0.25)}
            aria-label="放大"
          >
            <Plus className="size-5" />
          </button>
          <button
            type="button"
            className="rounded-full p-2 hover:bg-white/10"
            onClick={onClose}
            aria-label="關閉"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto px-3 pb-4"
        onWheel={(event) => {
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault()
            zoomBy(event.deltaY < 0 ? 0.12 : -0.12)
          }
        }}
        onPointerDown={(event) => {
          if (scale <= 1) return
          dragging.current = true
          last.current = { x: event.clientX, y: event.clientY }
          ;(event.target as HTMLElement).setPointerCapture?.(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!dragging.current) return
          const dx = event.clientX - last.current.x
          const dy = event.clientY - last.current.y
          last.current = { x: event.clientX, y: event.clientY }
          setOffset((value) => ({ x: value.x + dx, y: value.y + dy }))
        }}
        onPointerUp={() => {
          dragging.current = false
        }}
        onDoubleClick={() => {
          if (scale > 1) {
            setScale(1)
            setOffset({ x: 0, y: 0 })
          } else {
            setScale(2)
          }
        }}
      >
        {item.type === "video" ? (
          <video
            className="h-auto max-h-[calc(100dvh-7.5rem)] w-auto max-w-full rounded-lg object-contain"
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
          />
        ) : (
          <img
            src={item.src}
            alt={item.alt}
            className={cn(
              "h-auto max-h-[calc(100dvh-7.5rem)] w-auto max-w-full select-none rounded-lg object-contain shadow-2xl transition-transform duration-150",
              scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in",
            )}
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
            }}
            draggable={false}
          />
        )}
      </div>

      <p className="pb-4 text-center text-xs text-white/55 safe-pb">
        雙擊放大 · 捏合／按鈕縮放 · 拖曳移動 · Esc 關閉
      </p>
    </div>
  )
}

export function ZoomHint() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
      <ZoomIn className="size-3.5" />
      點擊放大
    </span>
  )
}
