export type BoardFilter = "structure" | "flow" | "content" | "gesture"

export type Board = {
  id: string
  slug: string
  title: string
  summary: string
  tags: string[]
  filters: BoardFilter[]
  description: string
  product: {
    title: string
    points: string[]
    prompt: string
  }
  design: {
    title: string
    points: string[]
    prompt: string
  }
  mock: "navigation" | "sheets" | "onboarding" | "lists" | "search" | "gestures"
}

export const boards: Board[] = [
  {
    id: "navigation",
    slug: "navigation",
    title: "導覽與 Tab Bar",
    summary: "iOS 底欄如何承載主要任務，又不搶內容焦點。",
    tags: ["結構", "資訊架構"],
    filters: ["structure"],
    description:
      "底欄不是裝飾，而是產品的「主要工作台」。它決定用戶每天回來得最快的三到五件事。",
    product: {
      title: "底欄是「核心任務清單」",
      points: [
        "每個 Tab 應對應高頻、可獨立成立的任務，而不是功能分區目錄。",
        "首個 Tab 通常是「回來得最快的價值」：今日、收件、首頁動態。",
        "超過 5 個 Tab 通常代表產品還沒敢刪除次要路徑。",
      ],
      prompt: "問自己：如果只能保留三個入口，哪三個能支撐產品的北星指標？",
    },
    design: {
      title: "可見但不搶戲",
      points: [
        "選中態用色與圖示填實，未選中保持低對比，讓內容區主導視線。",
        "標籤用短詞（2–4 字），避免句子化命名破壞掃讀節奏。",
        "大內容頁面時，底欄可隨滾動輕微隱藏／顯示，但要可預期。",
      ],
      prompt: "對照 HIG：Tab 是平行世界切換；推入式導覽才是層級深入。",
    },
    mock: "navigation",
  },
  {
    id: "sheets",
    slug: "sheets",
    title: "Sheet 與半模態",
    summary: "不離開當前脈絡，完成次級任務的產品取捨。",
    tags: ["流程", "層級"],
    filters: ["flow", "structure"],
    description:
      "半模態讓用戶「暫時分心，但不迷路」。它適合短任務、可撤銷決策，而不是深度編輯。",
    product: {
      title: "保留脈絡，完成次級任務",
      points: [
        "Sheet 適合：分享、篩選、快速設定、確認選項。",
        "若任務需要大量輸入或跨頁思考，應推入完整頁，而不是硬塞進 Sheet。",
        "用戶必須能「一眼看出怎麼離開」：下滑、點遮罩、或明確取消。",
      ],
      prompt: "判斷法則：任務完成後，用戶是否還需要看見背後那頁的狀態？需要 → Sheet。",
    },
    design: {
      title: "層級、遮罩、手勢一致",
      points: [
        "背後內容微縮／變暗，建立「臨時層」的空間感。",
        "頂部把手是可互動暗示，不只是裝飾線。",
        "高度分档（中／高）對應內容量，避免空白過多或內容被裁切。",
      ],
      prompt: "動效重點：進場跟手指速度相關，離場要有可中斷的下滑手勢。",
    },
    mock: "sheets",
  },
  {
    id: "onboarding",
    slug: "onboarding",
    title: "Onboarding 與空狀態",
    summary: "第一次見面如何建立信任，並把用戶推進第一個成功時刻。",
    tags: ["流程", "成長"],
    filters: ["flow"],
    description:
      "空不是失敗，是產品還沒被填滿。好的空狀態把焦慮轉成第一個可完成的動作。",
    product: {
      title: "導向第一個成功時刻",
      points: [
        "Onboarding 的目標不是「介紹功能」，而是讓用戶體驗一次核心價值。",
        "空狀態要給一個明確主按鈕，以及可跳過的次路徑。",
        "權限請求（通知、相簿）應出現在「為什麼需要」已成立之後。",
      ],
      prompt: "寫下：用戶完成哪個動作後，會覺得「這個 App 值得留下」？",
    },
    design: {
      title: "少字、強動作、可掃讀",
      points: [
        "標題一句話，說明價值；副文最多兩行，解釋代價或方式。",
        "插畫／抽象形狀服務情緒，不要變成說明書插圖牆。",
        "分頁點與「稍後」提供控制感，降低被強迫完成的壓力。",
      ],
      prompt: "檢查對比：主 CTA 是否在拇指熱區，且比次要文字明顯一個層級？",
    },
    mock: "onboarding",
  },
  {
    id: "lists",
    slug: "lists",
    title: "列表密度與掃讀",
    summary: "內容很多時，如何讓手指與視線一起找到下一步。",
    tags: ["內容", "掃讀"],
    filters: ["content", "structure"],
    description:
      "列表是行動介面最常見的「決策表面」。密度決定用戶是在掃讀，還是在掙扎。",
    product: {
      title: "一行承載一個決策",
      points: [
        "主標題回答「這是什麼」；副文回答「為什麼現在相關」。",
        "狀態標籤（待覆盤、高風險）應服務排序與過濾，而非裝飾。",
        "若用戶常需要比較兩列，考慮改成可並排的卡片／表格，而不是更密的列表。",
      ],
      prompt: "每列最多承載一個主動作。更多動作請放到詳情或滑出手勢。",
    },
    design: {
      title: "對齊、節奏、可點區域",
      points: [
        "圖示／頭像寬度一致，形成垂直節奏，視線可沿左緣快速下滑。",
        "列高至少滿足拇指點擊；分隔線比色塊分隔更輕、更適合長列表。",
        "次要資訊降對比，避免與標題搶同一視覺權重。",
      ],
      prompt: "在 iPad 上橫看：列表是否仍保有舒適行距，而不是被桌面化壓扁？",
    },
    mock: "lists",
  },
  {
    id: "search",
    slug: "search",
    title: "搜尋與發現",
    summary: "從「我想找」到「我被引導找到」的介面語彙。",
    tags: ["內容", "探索"],
    filters: ["content", "flow"],
    description:
      "搜尋同時服務「我知道要找什麼」與「我需要被啟發」。介面要同時容納精準與漫遊。",
    product: {
      title: "查詢與策展並存",
      points: [
        "空查詢狀態是策展機會：最近搜尋、熱門主題、編輯精選。",
        "占位文案可以示範「好的搜尋長什麼樣子」，降低冷啟動。",
        "篩選芯片是短期意圖切換，不應取代完整篩選面板。",
      ],
      prompt: "若零結果發生，提供可執行的下一步：改關鍵字、清篩選、或去瀏覽精選。",
    },
    design: {
      title: "輸入場是舞台中央",
      points: [
        "搜尋欄在視覺與拇指路徑上都要容易到達。",
        "結果列保持與全域列表一致的節奏，降低模式切換成本。",
        "鍵盤彈出時，關鍵操作（取消、篩選）仍需可見。",
      ],
      prompt: "iPad 橫向時，可把「精選」放到側欄，搜尋結果佔據主欄。",
    },
    mock: "search",
  },
  {
    id: "gestures",
    slug: "gestures",
    title: "手勢與微互動",
    summary: "滑、壓、回彈如何形成可學習的產品語感。",
    tags: ["手勢", "動效"],
    filters: ["gesture"],
    description:
      "手勢是可學習的產品語言。它必須可發現、可撤銷，並與系統習慣對齊。",
    product: {
      title: "效率捷徑，不是唯一路",
      points: [
        "破壞性動作（刪除）必須有確認或可復原，不能只靠隱藏手勢。",
        "新手要能用可見按鈕完成同一件事；手勢是加速器。",
        "手勢語義盡量跟隨系統：左滑動作、下拉刷新、邊緣返回。",
      ],
      prompt: "若某手勢每週使用率極低，它可能在製造學習成本，而不是效率。",
    },
    design: {
      title: "回饋要跟手",
      points: [
        "位移、透明度、色塊展開應跟手指同步，結束再做 settle 動畫。",
        "首次揭示可用提示點或一次教育氣泡，之後不要反覆打擾。",
        "減少同時競爭的手勢；同一區域只保留一個主導方向。",
      ],
      prompt: "在 iPad 上驗證：滑動閾值是否因螢幕變大而需要調整？",
    },
    mock: "gestures",
  },
]

export function getBoard(slug: string) {
  return boards.find((board) => board.slug === slug)
}

export function getAdjacentBoards(slug: string) {
  const index = boards.findIndex((board) => board.slug === slug)
  if (index < 0) return { prev: undefined, next: undefined }
  return {
    prev: boards[index - 1],
    next: boards[index + 1],
  }
}
