import { ListRow, PhoneFrame, StatusBar } from "@/components/phone/PhoneFrame"
import type { Board } from "@/data/boards"

function NavigationMock() {
  return (
    <PhoneFrame>
      <StatusBar />
      <div className="flex items-center justify-between px-3.5 pb-2.5 text-base font-semibold">
        <span />
        <span>今日</span>
        <span className="text-[15px] font-medium text-[#007aff]">編輯</span>
      </div>
      <div className="flex-1 overflow-hidden px-3.5 pb-3.5">
        <div className="mb-3 text-[28px] font-bold tracking-tight">早晨節奏</div>
        <ListRow title="專注 25 分" subtitle="即將開始 · 09:50" />
        <ListRow title="閱讀清單" subtitle="3 篇未讀" tone="orange" />
        <ListRow title="走路提醒" subtitle="達標 62%" tone="blue" />
      </div>
      <div className="grid grid-cols-4 border-t border-black/10 bg-white/80 px-1 pb-2.5 pt-2 text-center text-[10px] text-[#8e8e93] backdrop-blur">
        <div className="text-[#007aff]">
          <div className="mb-0.5 text-base">■</div>今日
        </div>
        <div>
          <div className="mb-0.5 text-base">□</div>探索
        </div>
        <div>
          <div className="mb-0.5 text-base">○</div>收藏
        </div>
        <div>
          <div className="mb-0.5 text-base">△</div>我的
        </div>
      </div>
    </PhoneFrame>
  )
}

function SheetsMock() {
  return (
    <PhoneFrame screenClassName="bg-gradient-to-b from-[#d8e2ec] to-[#b7c7d8]">
      <StatusBar />
      <div className="px-[18px] pt-12 text-[#1c1c1e]">
        <div className="text-[13px] opacity-70">專案</div>
        <div className="text-2xl font-bold tracking-tight">春季改版</div>
        <div className="mt-[18px] h-[120px] rounded-2xl bg-white/55" />
      </div>
      <div className="absolute bottom-2 left-2 right-2 animate-sheet-up rounded-[18px_18px_24px_24px] bg-white px-3.5 pb-[18px] pt-2.5 shadow-[0_-8px_40px_rgba(0,0,0,0.18)]">
        <div className="mx-auto mb-3 mt-0.5 h-1.5 w-9 rounded-full bg-[#d1d1d6]" />
        <div className="mb-2 text-[17px] font-bold">分享給團隊</div>
        <ListRow title="複製連結" subtitle="任何人可檢視" />
        <ListRow title="邀請編輯" subtitle="需要登入" tone="orange" />
        <div className="mt-2.5 rounded-xl bg-[#007aff] py-3 text-center font-semibold text-white">
          完成
        </div>
      </div>
    </PhoneFrame>
  )
}

function OnboardingMock() {
  return (
    <PhoneFrame screenClassName="bg-[#f7fafc]">
      <StatusBar />
      <div className="flex flex-1 flex-col justify-center px-3.5 pb-3.5 pt-6 text-center">
        <div className="mx-auto mb-4 h-[120px] w-[120px] rounded-[28px] bg-[radial-gradient(circle_at_30%_30%,#b8e0d8,transparent_55%),radial-gradient(circle_at_70%_65%,#a8c4e8,#dfe9f2_70%)]" />
        <div className="text-[22px] font-bold tracking-tight">開始你的第一個靈感</div>
        <div className="mx-4 mt-2 text-sm leading-snug text-[#6b7280]">
          把一句產品假設，放進可對照的畫面裡。
        </div>
        <div className="my-3 flex justify-center gap-1.5">
          <i className="h-1.5 w-[18px] rounded-full bg-[#1c1c1e]" />
          <i className="h-1.5 w-1.5 rounded-full bg-[#c7c7cc]" />
          <i className="h-1.5 w-1.5 rounded-full bg-[#c7c7cc]" />
        </div>
        <div className="rounded-xl bg-[#007aff] py-3 font-semibold text-white">建立靈感板</div>
        <div className="mt-2.5 text-sm text-[#007aff]">稍後再說</div>
      </div>
    </PhoneFrame>
  )
}

function ListsMock() {
  return (
    <PhoneFrame>
      <StatusBar />
      <div className="flex items-center justify-between px-3.5 pb-2.5 text-base font-semibold">
        <span className="text-[15px] font-medium text-[#007aff]">‹ 返回</span>
        <span>靈感庫</span>
        <span className="w-12" />
      </div>
      <div className="flex-1 overflow-hidden px-3.5 pb-3.5">
        <div className="mb-3 flex items-center gap-2 rounded-[10px] bg-black/10 px-3 py-2.5 text-[15px] text-[#8e8e93]">
          <span>⌕</span>
          <span>搜尋標題或標籤</span>
        </div>
        <ListRow title="導覽結構" subtitle="產品 · 已標記" trailing={<span className="text-[#c7c7cc]">›</span>} />
        <ListRow
          title="支付確認"
          subtitle="設計 · 待覆盤"
          tone="orange"
          trailing={<span className="text-[#c7c7cc]">›</span>}
        />
        <ListRow
          title="訂閱牆"
          subtitle="產品 · 高風險"
          tone="green"
          trailing={<span className="text-[#c7c7cc]">›</span>}
        />
        <ListRow
          title="通知權限"
          subtitle="成長 · 本週"
          tone="blue"
          trailing={<span className="text-[#c7c7cc]">›</span>}
        />
      </div>
    </PhoneFrame>
  )
}

function SearchMock() {
  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-3.5 pb-2.5 text-center text-base font-semibold">探索</div>
      <div className="flex-1 overflow-hidden px-3.5 pb-3.5">
        <div className="mb-3 flex items-center gap-2 rounded-[10px] bg-black/10 px-3 py-2.5 text-[15px] text-[#8e8e93]">
          <span>⌕</span>
          <span>試著搜「支付流程」</span>
        </div>
        <div className="mb-3 flex gap-2 overflow-hidden">
          <span className="rounded-full bg-[#1c1c1e] px-3 py-1.5 text-[13px] font-medium text-white">
            最近
          </span>
          <span className="rounded-full bg-[#e8eef5] px-3 py-1.5 text-[13px] font-medium">iOS</span>
          <span className="rounded-full bg-[#e8eef5] px-3 py-1.5 text-[13px] font-medium">成長</span>
          <span className="rounded-full bg-[#e8eef5] px-3 py-1.5 text-[13px] font-medium">動效</span>
        </div>
        <div className="mb-2 text-[13px] text-[#8e8e93]">為你精選</div>
        <ListRow title="底部操作列" subtitle="結構 · 12 則筆記" />
        <ListRow title="延遲載入骨架" subtitle="感知性能" tone="orange" />
        <ListRow title="錯誤恢復文案" subtitle="信任設計" tone="blue" />
      </div>
    </PhoneFrame>
  )
}

function GesturesMock() {
  return (
    <PhoneFrame>
      <StatusBar />
      <div className="flex items-center justify-between px-3.5 pb-2.5 text-base font-semibold">
        <span className="text-[15px] font-medium text-[#007aff]">‹ 收件</span>
        <span>手勢</span>
        <span />
      </div>
      <div className="flex-1 px-3.5 pb-3.5">
        <div className="mb-3.5 mt-1.5 flex items-center gap-2">
          <div className="h-2.5 w-2.5 animate-pulseRing rounded-full bg-[#007aff] shadow-[0_0_0_0_rgba(0,122,255,0.45)]" />
          <div className="text-[13px] text-[#6b7280]">向左滑查看快捷動作</div>
        </div>
        <div className="relative mt-[18px] h-16 overflow-hidden rounded-[14px] bg-[#e8edf3]">
          <div className="absolute inset-0 flex items-stretch justify-end">
            <button type="button" className="w-[72px] bg-[#8e8e93] text-xs font-semibold text-white">
              封存
            </button>
            <button type="button" className="w-[72px] bg-[#ff3b30] text-xs font-semibold text-white">
              刪除
            </button>
          </div>
          <div className="absolute inset-0 flex animate-swipe-hint items-center gap-3 rounded-[14px] bg-white px-3.5 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
            <div className="h-9 w-9 rounded-[10px] bg-gradient-to-br from-[#7ec8c0] to-[#5b8def]" />
            <div>
              <div className="text-sm font-semibold">設計覆盤邀請</div>
              <div className="text-xs text-[#8e8e93]">今天 10:20</div>
            </div>
          </div>
        </div>
        <div className="mt-[18px] rounded-[14px] bg-[#eef3f8] p-3.5 text-[13px] leading-snug text-[#3a4a5c]">
          長按可進入多選；下拉可重新整理。手勢越多，越需要第一次的輕提示。
        </div>
      </div>
    </PhoneFrame>
  )
}

const mockMap = {
  navigation: NavigationMock,
  sheets: SheetsMock,
  onboarding: OnboardingMock,
  lists: ListsMock,
  search: SearchMock,
  gestures: GesturesMock,
} as const

export function BoardMock({ mock }: { mock: Board["mock"] }) {
  const Comp = mockMap[mock]
  return <Comp />
}
