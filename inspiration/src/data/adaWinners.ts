export type AdaCategory =
  | "delight"
  | "inclusivity"
  | "innovation"
  | "interaction"
  | "social"
  | "visuals"
  | "spatial"

export type AdaKind = "app" | "game"

export type AdaWinner = {
  id: string
  slug: string
  year: 2021 | 2022 | 2023 | 2024 | 2025
  name: string
  developer: string
  kind: AdaKind
  category: AdaCategory
  platforms: string
  whyWon: string
  designTakeaways: string[]
  productTakeaways: string[]
  sourceUrl: string
  shots: string[]
}

export const adaCategoryLabel: Record<AdaCategory, string> = {
  delight: "Delight and Fun",
  inclusivity: "Inclusivity",
  innovation: "Innovation",
  interaction: "Interaction",
  social: "Social Impact",
  visuals: "Visuals and Graphics",
  spatial: "Spatial Computing",
}

const shot = (file: string) => `${import.meta.env.BASE_URL}shots/ada/${file}`

/** 近五年 Apple Design Awards 獲獎作品整理（官方理由摘要 + 教學用完整截圖示意） */
export const adaWinners: AdaWinner[] = [
  // —— 2025 ——
  {
    id: "2025-capwords",
    slug: "2025-capwords",
    year: 2025,
    name: "CapWords",
    developer: "HappyPlan Tech",
    kind: "app",
    category: "delight",
    platforms: "iPhone, iPad",
    whyWon:
      "把「拍下身邊物件 → 變成可互動字卡」做成超直覺的語言學習玩法；動畫、真實環境音與九語支援，讓學習像在世界裡玩耍。",
    designTakeaways: ["相機即入口，降低開始成本", "字卡轉場＋環境音強化記憶", "兒童與成人都能理解的視覺節奏"],
    productTakeaways: ["核心循環一拍即得", "把現實世界變成內容來源", "趣味與學習綁在同一動作"],
    sourceUrl: "https://www.apple.com/newsroom/2025/06/apple-unveils-winners-and-finalists-of-the-2025-apple-design-awards/",
    shots: [shot("2025-capwords-1.jpg"), shot("2025-capwords-2.jpg"), shot("2025-capwords-3.jpg")],
  },
  {
    id: "2025-speechify",
    slug: "2025-speechify",
    year: 2025,
    name: "Speechify",
    developer: "Speechify",
    kind: "app",
    category: "inclusivity",
    platforms: "iPhone, iPad",
    whyWon:
      "把網頁／PDF／掃描文字轉語音，支援大量語音與語言；Dynamic Type、VoiceOver 與低認知負荷介面，成為閱讀障礙、低視力與聽覺學習者的關鍵工具。",
    designTakeaways: ["降低認知負荷的資訊層級", "無障礙是產品預設而非附加", "播放控制永遠一指可達"],
    productTakeaways: ["輸入來源極廣＝場景覆蓋廣", "可及性直接創造市場擴張", "工具感與溫暖感並存"],
    sourceUrl: "https://www.apple.com/newsroom/2025/06/apple-unveils-winners-and-finalists-of-the-2025-apple-design-awards/",
    shots: [shot("2025-speechify-1.jpg"), shot("2025-speechify-2.jpg"), shot("2025-speechify-3.jpg")],
  },
  {
    id: "2025-play",
    slug: "2025-play",
    year: 2025,
    name: "Play",
    developer: "Rabbit 3 Times",
    kind: "app",
    category: "innovation",
    platforms: "iPhone, Mac",
    whyWon:
      "用原生 SwiftUI 做可互動原型，並能銜接 Xcode；把複雜原型能力做得可接近，跨裝置即時同步，縮短設計到工程距離。",
    designTakeaways: ["強大工具仍要視覺清晰分區", "原型互動必須像真 App", "App Clips／同步降低協作摩擦"],
    productTakeaways: ["對齊原生框架＝交付可信", "設計產物直接進入開發流", "降低專業門檻擴大用戶"],
    sourceUrl: "https://www.apple.com/newsroom/2025/06/apple-unveils-winners-and-finalists-of-the-2025-apple-design-awards/",
    shots: [shot("2025-play-1.jpg"), shot("2025-play-2.jpg"), shot("2025-play-3.jpg")],
  },
  {
    id: "2025-watch-duty",
    slug: "2025-watch-duty",
    year: 2025,
    name: "Watch Duty: Wildfire Maps",
    developer: "Sherwood Forestry Service",
    kind: "app",
    category: "social",
    platforms: "iPhone, iPad",
    whyWon:
      "野火危急時刻提供清晰、即時、可行動的資訊與資源；非商業志願運作，在真正需要時持續站上第一線。",
    designTakeaways: ["危機 UI：資訊優先於裝飾", "地圖＋狀態語義必須一眼可懂", "可靠比炫技更重要"],
    productTakeaways: ["信任來自準時與清楚", "社區場景定義北星指標", "關鍵路徑零干擾"],
    sourceUrl: "https://developer.apple.com/design/awards/2025/",
    shots: [shot("2025-watchduty-1.jpg"), shot("2025-watchduty-2.jpg"), shot("2025-watchduty-3.jpg")],
  },

  // —— 2024 ——
  {
    id: "2024-bears-gratitude",
    slug: "2024-bears-gratitude",
    year: 2024,
    name: "Bears Gratitude",
    developer: "Isuru Wanasinghe",
    kind: "app",
    category: "delight",
    platforms: "iPhone",
    whyWon:
      "用溫暖角色與儀式感，把每日感恩寫作做成可建立習慣的愉悅體驗，鼓勵真誠自我反思。",
    designTakeaways: ["角色溫度建立情感連結", "日常儀式需要柔和節奏", "少功能、深體驗"],
    productTakeaways: ["習慣產品靠情緒獎勵", "歡迎感降低開始阻力", "溫柔比催促更有效"],
    sourceUrl: "https://www.apple.com/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards/",
    shots: [shot("2024-bears-1.jpg"), shot("2024-bears-2.jpg"), shot("2024-bears-3.jpg")],
  },
  {
    id: "2024-oko",
    slug: "2024-oko",
    year: 2024,
    name: "oko",
    developer: "AYES",
    kind: "app",
    category: "inclusivity",
    platforms: "iPhone",
    whyWon:
      "用觸覺與聲音回饋告知行人號誌狀態，服務視障安全過街；善用 VoiceOver、Dynamic Type 等系統能力。",
    designTakeaways: ["多感官回饋設計", "安全場景禁止模糊狀態", "系統無障礙能力是基礎建設"],
    productTakeaways: ["單一高風險任務做到極致", "社會影響與產品價值合一", "即時反饋決定生死級體驗"],
    sourceUrl: "https://www.apple.com/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards/",
    shots: [shot("2024-oko-1.jpg"), shot("2024-oko-2.jpg"), shot("2024-oko-3.jpg")],
  },
  {
    id: "2024-procreate-dreams",
    slug: "2024-procreate-dreams",
    year: 2024,
    name: "Procreate Dreams",
    developer: "Procreate",
    kind: "app",
    category: "innovation",
    platforms: "iPad",
    whyWon:
      "把熟悉的筆刷／手勢／PencilKit 體驗延展到 2D 動畫；多點觸控與 Apple Pencil 控制直覺，創作門檻與表現力兼得。",
    designTakeaways: ["延續已驗證的手勢語言", "畫布最大化、控件可召喚", "專業深度不犧牲可學性"],
    productTakeaways: ["同一創作家族擴品類", "硬體能力變成差異化", "動畫時間軸要跟手"],
    sourceUrl: "https://www.apple.com/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards/",
    shots: [shot("2024-dreams-1.jpg"), shot("2024-dreams-2.jpg"), shot("2024-dreams-3.jpg")],
  },
  {
    id: "2024-crouton",
    slug: "2024-crouton",
    year: 2024,
    name: "Crouton",
    developer: "Devin Davies",
    kind: "app",
    category: "interaction",
    platforms: "iPhone, iPad",
    whyWon:
      "食譜收藏、購物清單與烹飪步驟介面乾淨；互動流暢，讓用戶把注意力留在料理台上而非螢幕。",
    designTakeaways: ["廚房場景：大字、高對比、少步驟", "手髒時的操作必須容錯", "步驟模式減少切換"],
    productTakeaways: ["場景化資訊架構", "從收藏到執行一條龍", "減少低頭看螢幕的時間"],
    sourceUrl: "https://www.apple.com/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards/",
    shots: [shot("2024-crouton-1.jpg"), shot("2024-crouton-2.jpg"), shot("2024-crouton-3.jpg")],
  },
  {
    id: "2024-gentler-streak",
    slug: "2024-gentler-streak",
    year: 2024,
    name: "Gentler Streak",
    developer: "Gentler Stories",
    kind: "app",
    category: "social",
    platforms: "iPhone, Apple Watch",
    whyWon:
      "以鼓勵而非比較的方式追蹤運動與休息；月摘要強調個人進展，整合身心健康資料。",
    designTakeaways: ["溫和語氣的資料視覺", "休息與訓練同等重要", "避免排行榜焦慮"],
    productTakeaways: ["健康產品可走反內卷路線", "歷史自我比較更可持續", "情緒設計即產品策略"],
    sourceUrl: "https://www.apple.com/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards/",
    shots: [shot("2024-gentler-1.jpg"), shot("2024-gentler-2.jpg"), shot("2024-gentler-3.jpg")],
  },

  // —— 2023 ——
  {
    id: "2023-universe",
    slug: "2023-universe",
    year: 2023,
    name: "Universe — Website Builder",
    developer: "Universe Exploration Company",
    kind: "app",
    category: "inclusivity",
    platforms: "iPhone, iPad, Mac",
    whyWon:
      "積木式網站搭建降低門檻；強 Dynamic Type／VoiceOver，支援多語，讓更多人能建立自己的網路空間。",
    designTakeaways: ["複雜創作工具的包容性預設", "積木系統＝可組合又可控", "跨 Apple 平台一致模型"],
    productTakeaways: ["降低創作門檻擴大供給", "無障礙擴大可服務人群", "行動端也能完成「發布」"],
    sourceUrl: "https://developer.apple.com/design/awards/2023/",
    shots: [shot("2023-universe-1.jpg"), shot("2023-universe-2.jpg"), shot("2023-universe-3.jpg")],
  },
  {
    id: "2023-flighty",
    slug: "2023-flighty",
    year: 2023,
    name: "Flighty",
    developer: "Flighty LLC",
    kind: "app",
    category: "interaction",
    platforms: "iPhone, iPad, Mac",
    whyWon:
      "航班追蹤與行程陪伴做到 Live Activities／Dynamic Island 典範；地圖、小組件、Siri、日曆與分享路徑完整，介面像機場資訊卻更友善。",
    designTakeaways: ["系統表面（島／小組件）是產品一部分", "關鍵狀態永遠可見", "旅行場景資訊密度要可掃讀"],
    productTakeaways: ["高焦慮任務＝狀態優先", "深度平台整合形成護城河", "分享 ETA 服務社交需求"],
    sourceUrl: "https://developer.apple.com/design/awards/2023/",
    shots: [shot("2023-flighty-1.jpg"), shot("2023-flighty-2.jpg"), shot("2023-flighty-3.jpg")],
  },
  {
    id: "2023-duolingo",
    slug: "2023-duolingo",
    year: 2023,
    name: "Duolingo",
    developer: "Duolingo, Inc.",
    kind: "app",
    category: "delight",
    platforms: "iPhone, iPad",
    whyWon:
      "全面改版介面與內容後更易開始、更好玩；任務、挑戰、排行與持續更新（含瀕危語言）維持長期投入。",
    designTakeaways: ["吉祥物與遊戲化一致語氣", "streak 要被小心設計", "改版仍保住品牌記憶點"],
    productTakeaways: ["學習產品靠日常回訪", "內容擴張維持新鮮", "開始門檻比功能多寡重要"],
    sourceUrl: "https://developer.apple.com/design/awards/2023/",
    shots: [shot("2023-duolingo-1.jpg"), shot("2023-duolingo-2.jpg"), shot("2023-duolingo-3.jpg")],
  },
  {
    id: "2023-headspace",
    slug: "2023-headspace",
    year: 2023,
    name: "Headspace",
    developer: "Headspace",
    kind: "app",
    category: "social",
    platforms: "iPhone, iPad, Apple Watch",
    whyWon:
      "正念產品的長期標竿：清晰導覽、舒服插畫、多元內容與 Watch 整合，讓人容易找到對的練習。",
    designTakeaways: ["插畫系統形成品牌安全感", "分類標籤要「目的清楚」", "短時練習入口不可被埋沒"],
    productTakeaways: ["長期品類領導靠體驗一致性", "多元聲音擴大代表感", "手錶是微時刻入口"],
    sourceUrl: "https://developer.apple.com/design/awards/2023/",
    shots: [shot("2023-headspace-1.jpg"), shot("2023-headspace-2.jpg"), shot("2023-headspace-3.jpg")],
  },

  // —— 2022 ——
  {
    id: "2022-procreate",
    slug: "2022-procreate",
    year: 2022,
    name: "Procreate",
    developer: "Savage Interactive",
    kind: "app",
    category: "inclusivity",
    platforms: "iPad",
    whyWon:
      "為藝術家工具補上顫抖過濾、輔助觸控選單、音訊回饋、色盲設定等，擴大可創作人群，同時維持專業深度。",
    designTakeaways: ["專業工具也能把無障礙做深", "輔助功能不干擾主流程", "回饋通道多樣化"],
    productTakeaways: ["包容性即市場擴張", "既有用戶信任上再加能力", "iPad 創作平台定位清晰"],
    sourceUrl: "https://developer.apple.com/design/awards/2022/",
    shots: [shot("2022-procreate-1.jpg"), shot("2022-procreate-2.jpg"), shot("2022-procreate-3.jpg")],
  },
  {
    id: "2022-halide",
    slug: "2022-halide",
    year: 2022,
    name: "Halide Mark II",
    developer: "Lux Optics",
    kind: "app",
    category: "visuals",
    platforms: "iPhone, iPad, Apple Watch",
    whyWon:
      "把複雜手動相機控制收進像底片相機般清晰的 UI；手勢對老手直覺、對新手可學，視覺極度克制而精準。",
    designTakeaways: ["擬物語彙服務專業心智模型", "功能多但不雜亂", "手勢＝快捷，可見控制＝可發現"],
    productTakeaways: ["垂直專家產品靠信任與控制感", "跨 iPhone／iPad 各自優化", "克制視覺也是差異化"],
    sourceUrl: "https://developer.apple.com/design/awards/2022/",
    shots: [shot("2022-halide-1.jpg"), shot("2022-halide-2.jpg"), shot("2022-halide-3.jpg")],
  },
  {
    id: "2022-not-boring-habits",
    slug: "2022-not-boring-habits",
    year: 2022,
    name: "(Not Boring) Habits",
    developer: "Andy Works LLC",
    kind: "app",
    category: "delight",
    platforms: "iPhone, iPad",
    whyWon:
      "把習慣追蹤做成有設計感與觸覺趣味的旅程；遊戲化與精緻視覺讓枯燥追蹤變成藝術體驗。",
    designTakeaways: ["工具類也能有強視覺敘事", "觸覺是Delight的一部分", "進度呈現像冒險而非表格"],
    productTakeaways: ["同質化賽道用體驗突圍", "情緒設計提升留存", "小團隊精品策略有效"],
    sourceUrl: "https://developer.apple.com/design/awards/2022/",
    shots: [shot("2022-habits-1.jpg"), shot("2022-habits-2.jpg"), shot("2022-habits-3.jpg")],
  },

  // —— 2021 ——
  {
    id: "2021-voice-dream",
    slug: "2021-voice-dream",
    year: 2021,
    name: "Voice Dream Reader",
    developer: "Voice Dream LLC",
    kind: "app",
    category: "inclusivity",
    platforms: "iPhone, iPad",
    whyWon:
      "頂尖文字轉語音閱讀器，支援多來源與多語言；高度可自訂音色、口音與速度，服務多元閱讀需求。",
    designTakeaways: ["可自訂參數要分層呈現", "閱讀器核心是聆聽控制", "包容性細節決定專業度"],
    productTakeaways: ["輔助科技可做成主流體驗", "格式兼容是護城河", "個人化語音＝長期黏著"],
    sourceUrl: "https://developer.apple.com/design/awards/2021/",
    shots: [shot("2021-voicedream-1.jpg"), shot("2021-voicedream-2.jpg"), shot("2021-voicedream-3.jpg")],
  },
  {
    id: "2021-pokpok",
    slug: "2021-pokpok",
    year: 2021,
    name: "Pok Pok Playroom",
    developer: "Pok Pok",
    kind: "app",
    category: "delight",
    platforms: "iPhone, iPad",
    whyWon:
      "以細膩動畫與深思熟慮的互動，打造迷人、可探索的玩樂空間，Delight 來自每一次觸碰回饋。",
    designTakeaways: ["互動本身就是內容", "動畫品質決定情緒", "兒童產品也要設計尊嚴"],
    productTakeaways: ["無目標遊玩也能成立", "探索密度代替功能列表", "感官回饋驅動停留"],
    sourceUrl: "https://developer.apple.com/design/awards/2021/",
    shots: [shot("2021-pokpok-1.jpg"), shot("2021-pokpok-2.jpg"), shot("2021-pokpok-3.jpg")],
  },
  {
    id: "2021-loona",
    slug: "2021-loona",
    year: 2021,
    name: "Loóna",
    developer: "Loóna Inc",
    kind: "app",
    category: "visuals",
    platforms: "iPhone, iPad",
    whyWon:
      "以出色圖像、繪製介面與高質量動畫形成獨特且一致的主題世界，視覺成為放鬆體驗的核心。",
    designTakeaways: ["主題世界要從頭到尾一致", "上色／拼圖互動服務情緒目標", "夜間使用的對比與節奏"],
    productTakeaways: ["視覺療癒可產品化", "短循環適合睡前場景", "風格即品牌"],
    sourceUrl: "https://developer.apple.com/design/awards/2021/",
    shots: [shot("2021-loona-1.jpg"), shot("2021-loona-2.jpg"), shot("2021-loona-3.jpg")],
  },
]

export const adaYears = [2025, 2024, 2023, 2022, 2021] as const

export function getAdaWinner(slug: string) {
  return adaWinners.find((item) => item.slug === slug)
}

export function adaByYear(year: number | "all") {
  if (year === "all") return adaWinners
  return adaWinners.filter((item) => item.year === year)
}
