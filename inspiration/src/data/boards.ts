export type Category = "onboarding" | "product" | "style"

export type MediaItem = {
  type: "image" | "video"
  src: string
  alt: string
  poster?: string
}

export type Board = {
  id: string
  slug: string
  title: string
  summary: string
  category: Category
  inspiredBy: string
  tags: string[]
  description: string
  media: MediaItem[]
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
}

const shot = (file: string) => `${import.meta.env.BASE_URL}shots/${file}`

export const categoryMeta: Record<
  Category,
  { label: string; labelZh: string; blurb: string }
> = {
  onboarding: {
    label: "Onboarding",
    labelZh: "引導流程",
    blurb: "第一次打開 App 如何建立信任與完成首個成功時刻。",
  },
  product: {
    label: "Product",
    labelZh: "產品參考",
    blurb: "核心任務、資訊架構與高頻場景怎麼被組織。",
  },
  style: {
    label: "Style",
    labelZh: "設計風格",
    blurb: "材質、字級、色彩與動勢形成的視覺語氣。",
  },
}

export const boards: Board[] = [
  {
    id: "onboarding-welcome",
    slug: "onboarding-welcome",
    title: "歡迎頁：價值一句話",
    summary: "用大幅視覺與極短文案，先說清「你為什麼該留下」。",
    category: "onboarding",
    inspiredBy: "Apple Design Award 級旅行／工具類 App 的開場節奏",
    tags: ["Onboarding", "ADA"],
    description:
      "獲獎 App 的歡迎頁很少堆功能列表，而是先用一個情緒畫面 + 一句價值主張，再給明確前進按鈕。",
    media: [
      {
        type: "image",
        src: shot("ada-onboarding-welcome.jpg"),
        alt: "Onboarding welcome screen inspired by Apple Design Award apps",
      },
    ],
    product: {
      title: "先承諾結果，再談功能",
      points: [
        "首屏只回答：用這個 App 之後，生活會多出什麼？",
        "CTA 應導向第一個可完成動作，而不是註冊牆。",
        "可跳過／稍後，降低被強迫感。",
      ],
      prompt: "如果只能留一行字，用戶會不會仍知道這產品為誰解決什麼？",
    },
    design: {
      title: "畫面大於說明書",
      points: [
        "主視覺佔據大部分視窗，文案層級嚴格收斂。",
        "進度點暗示還有步驟，但不搶 CTA。",
        "留白與字距傳達「精品感」，接近 ADA 評審偏好。",
      ],
      prompt: "關掉文案後，單看畫面是否仍像同一個產品品類？",
    },
  },
  {
    id: "onboarding-permission",
    slug: "onboarding-permission",
    title: "權限請求：先給理由",
    summary: "通知／定位等權限出現在價值已成立之後。",
    category: "onboarding",
    inspiredBy: "ADA 健康與效率類 App 的權限敘事",
    tags: ["Onboarding", "Trust"],
    description:
      "系統權限彈窗前，先用自有畫面解釋「為什麼需要」。這是獲獎產品常見的信任設計。",
    media: [
      {
        type: "image",
        src: shot("ada-onboarding-permission.jpg"),
        alt: "Permission education screen inspired by award-winning iOS apps",
      },
    ],
    product: {
      title: "權限是交易成本",
      points: [
        "只在用戶即將用到該能力時請求。",
        "拒絕路徑必須仍能完成核心流程。",
        "文案講收益，不講技術細節。",
      ],
      prompt: "用戶點「不允許」後，產品是否仍然可用、可理解？",
    },
    design: {
      title: "單一焦點、雙軌離開",
      points: [
        "圖示 + 標題 + 短說明形成單一閱讀路徑。",
        "主按鈕與次要文字鏈形成清晰層級。",
        "背景乾淨，避免與系統 Alert 視覺衝突。",
      ],
      prompt: "拇指是否能不思考就點到主行動？",
    },
  },
  {
    id: "onboarding-ready",
    slug: "onboarding-ready",
    title: "完成態：送進第一個任務",
    summary: "結束引導時，直接把用戶推入可成功的首個操作。",
    category: "onboarding",
    inspiredBy: "ADA 消費與創作類 App 的 activation 收尾",
    tags: ["Onboarding", "Activation"],
    description:
      "好的收尾不是「恭喜你看完簡報」，而是「你現在可以開始做 X」。",
    media: [
      {
        type: "image",
        src: shot("ada-onboarding-ready.jpg"),
        alt: "Onboarding completion screen leading into first success",
      },
    ],
    product: {
      title: "用行動關閉引導",
      points: [
        "完成頁的主按鈕應進入真實任務，而不是首頁閒逛。",
        "若有範例資料，標註可替換，降低空白焦慮。",
        "記錄 activation 事件作為成長指標。",
      ],
      prompt: "從打開 App 到第一次「哇」需要幾步？能否再減一步？",
    },
    design: {
      title: "慶祝克制、行動清晰",
      points: [
        "成功視覺短暫且安靜，避免煙火式干擾。",
        "主 CTA 對比最高。",
        "色彩延續前幾頁，形成系列感。",
      ],
      prompt: "完成頁是否看起來像同一套 onboarding 的最後一幀？",
    },
  },
  {
    id: "product-live-status",
    slug: "product-live-status",
    title: "即時狀態儀表",
    summary: "把高焦慮任務（航班／物流）做成可掃讀的狀態舞台。",
    category: "product",
    inspiredBy: "Apple Design Award 旅行追蹤類獲獎產品語彙",
    tags: ["Product", "ADA", "Status"],
    description:
      "獲獎產品常把「現在最重要的一件事」放在首屏中央，用地圖／時間軸降低不確定性。",
    media: [
      {
        type: "image",
        src: shot("ada-product-flight.jpg"),
        alt: "Live status product screen inspired by award-winning travel apps",
      },
    ],
    product: {
      title: "狀態優先於目錄",
      points: [
        "首屏回答「現在怎麼樣了」，不是功能清單。",
        "次要資訊摺疊進卡片，避免同時搶焦點。",
        "更新頻率要可感知（剛剛更新／延遲）。",
      ],
      prompt: "用戶打開 App 的前 3 秒，能否判斷要不要採取行動？",
    },
    design: {
      title: "深色舞台 + 高對比資料",
      points: [
        "地圖／視覺作為情緒錨點，數據用清晰字重。",
        "玻璃底欄不壓過主內容。",
        "狀態色語義穩定（準點／延誤）。",
      ],
      prompt: "去掉顏色後，層級是否仍清楚？",
    },
  },
  {
    id: "product-creation-surface",
    slug: "product-creation-surface",
    title: "創作主舞台",
    summary: "工具類產品把畫布做大，控件收成可召喚的浮層。",
    category: "product",
    inspiredBy: "ADA 創意工具類獲獎 App 的工作區哲學",
    tags: ["Product", "Creation"],
    description:
      "創作類獲獎作品幾乎都把「作品本身」當主角，工具是伺候畫布的，而不是反過來。",
    media: [
      {
        type: "image",
        src: shot("ada-product-canvas.jpg"),
        alt: "Creation workspace product reference inspired by ADA creative apps",
      },
    ],
    product: {
      title: "減少模式切換",
      points: [
        "常用工具一指可達；進階工具二次展開。",
        "撤銷／重做必須永遠在場。",
        "匯出是高潮動作，不要藏太深。",
      ],
      prompt: "新手 30 秒內能否做出第一個可見結果？",
    },
    design: {
      title: "控件讓位給內容",
      points: [
        "工具列半透明，避免切碎畫布。",
        "選中態明確但不炫技。",
        "暗色工作區提升色彩判斷。",
      ],
      prompt: "控件隱藏後，畫面是否仍像專業工具？",
    },
  },
  {
    id: "product-calm-loop",
    slug: "product-calm-loop",
    title: "安靜的日常循環",
    summary: "健康／正念類產品用單一動作承載每日回訪。",
    category: "product",
    inspiredBy: "ADA 健康與生活類獲獎產品的日循環設計",
    tags: ["Product", "Habit"],
    description:
      "不是儀表板堆指標，而是一個可完成的儀式動作 + 溫和回饋。",
    media: [
      {
        type: "image",
        src: shot("ada-product-mindful.jpg"),
        alt: "Calm daily loop product screen inspired by wellness award apps",
      },
    ],
    product: {
      title: "一屏一事",
      points: [
        "每日主線任務唯一。",
        "進度回饋即時且可逆。",
        "社群／商城等次級入口遠離主儀式。",
      ],
      prompt: "如果用戶每天只打開 20 秒，他能否完成一次有價值的互動？",
    },
    design: {
      title: "柔和、呼吸感、低噪音",
      points: [
        "大圓形／環形引導視線到當下動作。",
        "字級偏大，資訊密度刻意低。",
        "動效緩慢，符合品類情緒。",
      ],
      prompt: "靜音截圖是否仍傳達「平靜」？",
    },
  },
  {
    id: "style-editorial",
    slug: "style-editorial",
    title: "編輯式大字排版",
    summary: "用海報級字級建立品牌記憶點。",
    category: "style",
    inspiredBy: "ADA 視覺表達突出的內容／文化類 App",
    tags: ["Style", "Typography"],
    description:
      "獲獎作品常敢用「過大」的字級與不對稱留白，讓介面像一本精緻刊物。",
    media: [
      {
        type: "image",
        src: shot("ada-style-editorial.jpg"),
        alt: "Editorial typography style reference for iOS",
      },
    ],
    product: {
      title: "風格服務識別",
      points: [
        "強排版適合作為品牌入口或內容封面。",
        "閱讀任務重的頁面要切換到更克制的正文樣式。",
        "風格一致性比單頁驚艷更重要。",
      ],
      prompt: "這套排版能否延展到列表、設定、空狀態？",
    },
    design: {
      title: "對比、節奏、裁切",
      points: [
        "超大標題 + 極短副文。",
        "高對比色塊形成記憶點。",
        "避免裝飾線與多餘圖標。",
      ],
      prompt: "縮成 App Icon 色感，是否仍認得同一套風格？",
    },
  },
  {
    id: "style-glass",
    slug: "style-glass",
    title: "玻璃層與景深",
    summary: "半透明材質表達層級，而不是到處加陰影卡片。",
    category: "style",
    inspiredBy: "ADA 與 iOS 系統材質語彙的精緻用法",
    tags: ["Style", "Materials"],
    description:
      "好的玻璃不是特效秀，而是讓前景控件浮在真實內容之上，保留空間感。",
    media: [
      {
        type: "image",
        src: shot("ada-style-glass.jpg"),
        alt: "Glass material style reference inspired by refined iOS apps",
      },
    ],
    product: {
      title: "層級服務任務切換",
      points: [
        "臨時控件用玻璃；永久內容用實底。",
        "避免整頁毛玻璃導致可讀性崩壞。",
        "深色／淺色模式都要驗證對比。",
      ],
      prompt: "關掉模糊後，資訊架構是否仍然成立？",
    },
    design: {
      title: "透明、模糊、描邊克制",
      points: [
        "前景卡片半透明，背景提供景深。",
        "細描邊勝過厚重投影。",
        "文字對比必須過無障礙門檻。",
      ],
      prompt: "在陽光下（高亮度）是否仍然可讀？",
    },
  },
  {
    id: "style-motion-graphics",
    slug: "style-motion-graphics",
    title: "動態圖形語氣",
    summary: "用幾何動勢建立年輕、活力但不廉價的品牌感。",
    category: "style",
    inspiredBy: "ADA 互動與視覺表達突出的消費級 App",
    tags: ["Style", "Motion"],
    description:
      "動效在獲獎作品裡是「角色」，不是過場。靜幀也要站得住。",
    media: [
      {
        type: "image",
        src: shot("ada-style-motion.jpg"),
        alt: "Motion graphics style still inspired by playful award-winning apps",
      },
    ],
    product: {
      title: "動效承載情緒節點",
      points: [
        "用在歡迎、成功、空狀態等情緒點。",
        "設定頁等效率場景要安靜。",
        "提供減少動態的系統偏好尊重。",
      ],
      prompt: "若完全靜止，品牌是否仍成立？",
    },
    design: {
      title: "形狀語言可複用",
      points: [
        "幾何形、配色、節奏要能組成設計系統。",
        "主 CTA 仍需在動效之上保持可點。",
        "避免同時多個動畫搶注意力。",
      ],
      prompt: "抽出 3 個形狀，能否識別是同一產品家族？",
    },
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

export function boardsByCategory(category: Category | "all") {
  if (category === "all") return boards
  return boards.filter((board) => board.category === category)
}
