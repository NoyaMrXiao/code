import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Minus, Plus, X, ZoomIn } from "lucide-react"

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
  const moved = useRef(false)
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
    setScale((value) => {
      const next = Math.min(4, Math.max(1, Number((value + delta).toFixed(2))))
      if (next === 1) setOffset({ x: 0, y: 0 })
      return next
    })
  }

  const resetZoom = () => {
    setScale(1)
    setOffset({ x: 0, y: 0 })
  }

  const closeFromBlank = () => {
    if (moved.current) return
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/92 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="媒體預覽"
      onClick={closeFromBlank}
    >
      <div
        className="flex items-center justify-between gap-3 px-4 py-3 safe-pt"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate text-sm text-white/70">
            {index + 1} / {items.length}
          </p>
          <p className="truncate text-sm font-medium">{item.alt}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            onClick={() => zoomBy(-0.35)}
            aria-label="縮小"
          >
            <Minus className="size-5" />
          </button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            onClick={() => zoomBy(0.35)}
            aria-label="放大"
          >
            <Plus className="size-5" />
          </button>
          <button
            type="button"
            className="flex h-11 min-w-11 items-center justify-center gap-1 rounded-full bg-white px-3 font-semibold text-black hover:bg-white/90"
            onClick={onClose}
            aria-label="關閉預覽"
          >
            <X className="size-5" />
            <span className="pr-0.5 text-sm">關閉</span>
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-0 flex-1 cursor-zoom-out items-center justify-center overflow-auto px-3 pb-4"
        onPointerDown={() => {
          moved.current = false
        }}
        onClick={closeFromBlank}
        onWheel={(event) => {
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault()
            zoomBy(event.deltaY < 0 ? 0.12 : -0.12)
          }
        }}
      >
        {items.length > 1 && (
          <>
            <button
              type="button"
              className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25 disabled:opacity-30 md:left-5"
              disabled={index <= 0}
              onClick={(event) => {
                event.stopPropagation()
                onIndexChange(Math.max(0, index - 1))
              }}
              aria-label="上一張"
            >
              <ChevronLeft className="size-7" />
            </button>
            <button
              type="button"
              className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25 disabled:opacity-30 md:right-5"
              disabled={index >= items.length - 1}
              onClick={(event) => {
                event.stopPropagation()
                onIndexChange(Math.min(items.length - 1, index + 1))
              }}
              aria-label="下一張"
            >
              <ChevronRight className="size-7" />
            </button>
          </>
        )}
        {item.type === "video" ? (
          <video
            className="h-auto max-h-[calc(100dvh-7.5rem)] w-auto max-w-full rounded-lg object-contain"
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            onClick={(event) => event.stopPropagation()}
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
            onClick={(event) => {
              event.stopPropagation()
              if (moved.current) return
              if (scale > 1) {
                resetZoom()
              } else {
                setScale(2)
              }
            }}
            onPointerDown={(event) => {
              moved.current = false
              if (scale <= 1) return
              dragging.current = true
              last.current = { x: event.clientX, y: event.clientY }
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
            onPointerMove={(event) => {
              if (!dragging.current) return
              const dx = event.clientX - last.current.x
              const dy = event.clientY - last.current.y
              if (Math.abs(dx) + Math.abs(dy) > 3) moved.current = true
              last.current = { x: event.clientX, y: event.clientY }
              setOffset((value) => ({ x: value.x + dx, y: value.y + dy }))
            }}
            onPointerUp={() => {
              dragging.current = false
            }}
          />
        )}
      </div>

      <p
        className="pb-4 text-center text-xs text-white/55 safe-pb"
        onClick={(event) => event.stopPropagation()}
      >
        點空白關閉 · 左右切換截圖 · 點圖放大／還原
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
