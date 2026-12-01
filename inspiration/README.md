# 圖念 Atelier

靜態靈感設計簿：收集 App / iOS 介面中的關鍵圖式，並拆成**產品思考**與**設計思考**，方便在 iPad 上即時翻看。

## 本機預覽

```bash
cd inspiration
python3 -m http.server 8765 --bind 127.0.0.1
```

打開 `http://127.0.0.1:8765`。

## 結構

- `index.html` — 首頁與靈感列表
- `boards/` — 各主題靈感板（導覽、Sheet、Onboarding、列表、搜尋、手勢）
- `css/main.css` — 樣式（偏 iPad 閱讀）
- `js/main.js` — 篩選與頂欄互動

畫面為教學用示意重建，不是特定 App 的截圖複製。
