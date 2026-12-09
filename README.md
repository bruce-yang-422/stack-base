<p align="center">
  <img src="icons/icon.svg" alt="Stack Base 圖示" width="84" height="84" />
</p>

<h1 align="center">Stack Base</h1>

<p align="center">
  本機優先網頁工具、PWA、瀏覽器擴充功能與 Windows 工具入口
</p>

<p align="center">
  <a href="https://stack-base.com/"><strong>立即使用</strong></a> ·
  <a href="https://stack-base.com/?view=compact">精簡清單檢視</a> ·
  <a href="https://github.com/bruce-yang-422/stack-base/releases/download/ext-v1.1.0/stack-base-extension-v1.1.0.zip">下載瀏覽器擴充功能</a> ·
  <a href="https://github.com/bruce-yang-422/stack-base/issues">回報問題</a>
</p>

<p align="center">
  <a href="https://stack-base.com/"><img alt="部署：GitHub Pages" src="https://img.shields.io/badge/部署-GitHub%20Pages-222222?logo=github" /></a>
  <a href="manifest.webmanifest"><img alt="PWA：支援離線" src="https://img.shields.io/badge/PWA-支援離線-2563EB" /></a>
  <a href="https://github.com/bruce-yang-422/stack-base/releases/tag/ext-v1.1.0"><img alt="擴充功能：ext-v1.1.0" src="https://img.shields.io/badge/Chrome%20%2F%20Edge%20擴充功能-v1.1.0-7C3AED" /></a>
  <img alt="技術：原生前端" src="https://img.shields.io/badge/HTML%20%2F%20CSS%20%2F%20ES%20Modules-零建置-059669" />
  <img alt="工具生態：26 款" src="https://img.shields.io/badge/工具生態-26%20款-475569" />
</p>

---

## 專案簡介

**Stack Base**（[stack-base.com](https://stack-base.com/)）是一個純前端靜態入口網站，集中介紹由 [Bruce Yang](https://github.com/bruce-yang-422) 開發的 26 款工具：包含 23 款本機優先網頁工具、PWA、Chrome／Edge 擴充功能與 Android 應用程式，以及 3 款另設介紹與下載網站的 Windows 桌面工具。使用情境涵蓋文字閱讀、圖片處理、文件表單、條碼、生活財務、影音下載、提醒與電源管理。

本站採用零建置原生 HTML、CSS 與 ES Modules 開發，所有偏好設定僅儲存於瀏覽器本機，不需註冊帳號、不含第三方追蹤碼，並支援安裝為 PWA 離線使用。

## 為什麼使用 Stack Base

- **單一入口查找網頁工具**：將 23 款分散於各子網域的網頁、PWA、瀏覽器擴充功能與 Android 工具集中於同一頁面，並在文件中提供 3 款 Windows 桌面工具的介紹與下載入口。
- **鍵盤優先的快速啟動體驗**：內建 `⌘K` / `Ctrl+K` 快速指令面板，支援中英文名稱、網址與功能關鍵字即時搜尋，並可將常用工具釘選到上方以數字鍵 `1`–`9` 直接開啟。
- **雙重檢視與詳細說明**：提供「卡片檢視」與高密度 4 欄「精簡清單」（按 `V` 切換）；點選「詳細說明」即可展開工具特色、隱私運作方式、使用技術與原始碼連結。
- **本機優先與可攜備份**：釘選清單、最近開啟與開啟次數皆保存在瀏覽器 `localStorage`，支援 JSON 匯出與還原備份。
- **完整 PWA 離線體驗**：支援桌面／手機一鍵安裝、App 捷徑啟動（`?view=compact`、`?search=1`）、離線備援頁，以及不中斷操作的版本更新通知。
- **雙語與外觀模式**：內建繁體中文／英文切換，以及依系統設定、淺色、深色三種模式。

## 收錄工具一覽

工具生態共 26 款，皆提供 `*.stack-base.com` 官方入口；其中 Windows 桌面工具的網站包含產品介紹、系統需求與最新版下載連結：

| 分類 | 工具 | 網址 | 主要用途 | 支援平台 |
| --- | --- | --- | --- | --- |
| 文字與閱讀 | BlankFlow | [blankflow.stack-base.com](https://blankflow.stack-base.com/) | 保留社群貼文空白行、中英數留白、全半形轉換與字數統計 | 網頁版、PWA |
| 文字與閱讀 | 英文命名與大小寫轉換工具 | [tool-a01.stack-base.com](https://tool-a01.stack-base.com/) | 英文大小寫、命名格式與字元統計 | 網頁版 |
| 文字與閱讀 | LINE 訊息排版 | [bubble.stack-base.com](https://bubble.stack-base.com/) | LINE 氣泡預覽、逐行寬度分析、智慧拆行與選用 BYOK AI 斷行 | 網頁版 |
| 文字與閱讀 | Parchment | [parchment.stack-base.com](https://parchment.stack-base.com/) | 本機唯讀 Markdown／純文字閱讀器，支援搜尋、Wiki Links 與圖表 | 網頁版、PWA、Chrome 擴充功能、Android 應用程式 |
| 圖片與設計 | Image Merger | [image-merger.stack-base.com](https://image-merger.stack-base.com/) | 最多 50 張圖片拖曳排序，直向、橫向或網格合併與分段下載 | 網頁版 |
| 圖片與設計 | 圖片色票工作室 | [palette.stack-base.com](https://palette.stack-base.com/) | 圖片取色、Oklch 調和配色、WCAG 對比檢測與多格式匯出 | 網頁版、PWA |
| 圖片與設計 | 台灣證件照 DIY | [idphoto.stack-base.com](https://idphoto.stack-base.com/) | 依證件規格裁切照片、對齊人像，輸出單張 JPG 或 300 DPI 的 4×6 吋沖印排版 | 網頁版 |
| 圖片與設計 | Switch Image | [switchimage.stack-base.com](https://switchimage.stack-base.com/) | 14 類輸入（含 HEIC）與 9 種輸出批次轉檔、縮放、浮水印與 ZIP 下載 | 網頁版、PWA |
| 文件與條碼 | PDF 本機工具箱 | [pdf.stack-base.com](https://pdf.stack-base.com/) | 透過 WebAssembly 在本機完成 PDF 解鎖、合併、分割與旋轉 | 網頁版、PWA、Chrome 擴充功能 |
| 文件與條碼 | 表單填寫中心 | [office-forms.stack-base.com](https://office-forms.stack-base.com/) | 請假、請款、採購、收據等 12 種行政財務表單填寫與列印 | 網頁版、PWA |
| 文件與條碼 | 紙尺 PaperScale | [paperscale.stack-base.com](https://paperscale.stack-base.com/) | 紙張與相片尺寸比較、DPI 像素換算 | 網頁版 |
| 文件與條碼 | QRForge | [qrforge.stack-base.com](https://qrforge.stack-base.com/) | 單張與 CSV／Excel 批次 QR Code、條碼產生與標籤紙列印 | 網頁版、PWA |
| 文件與條碼 | WiFi QR Code Generator | [wifiqr.stack-base.com](https://wifiqr.stack-base.com/) | 2.4G／5G／Wi-Fi 7 MLO QR Code 卡片、列印與 SVG／EPS 匯出 | 網頁版、PWA |
| 連結與瀏覽器 | Clean URL（乾淨連結） | [cleanlink.stack-base.com](https://cleanlink.stack-base.com/) | 移除 UTM 等追蹤參數、快速複製乾淨網址 | 網頁版、PWA、Chrome 擴充功能 |
| 生活與財務 | 週期與體溫計算器 | [cycle-bbt.stack-base.com](https://cycle-bbt.stack-base.com/) | 月經週期、基礎體溫、日曆紀錄與排卵估算（9 種語言） | 網頁版、PWA |
| 生活與財務 | 日期計算器 | [date-calculator.stack-base.com](https://date-calculator.stack-base.com/) | 日期差與日期推算工具，支援首尾計日、月底調整、8 種語言與結果圖卡匯出 | 網頁版 |
| 生活與財務 | 房東帳務管理工具 | [rentbill.stack-base.com](https://rentbill.stack-base.com/) | 多戶租金、抄表度數、水電分攤、儲值與 LINE 帳單文字 | 網頁版、PWA |
| 生活與財務 | 問牌 Prompt | [tarot.stack-base.com](https://tarot.stack-base.com/) | 78 張偉特塔羅抽牌、產生 AI 解牌 Prompt 與 BYOK 串接 | 網頁版、PWA |
| 生活與財務 | 今天吃什麼？ | [eat.stack-base.com](https://eat.stack-base.com/) | 212 種台灣日常外食與口袋餐廳抽籤、篩選及飲食紀錄 | 網頁版、PWA |
| 瀏覽器擴充 | TextView（字讀） | [textview.stack-base.com](https://textview.stack-base.com/) | 擷取網頁內文套用乾淨閱讀版面，支援字型與網站規則設定 | Chrome 擴充功能 |
| 瀏覽器擴充 | Cookie Manager | [cookie-manager.stack-base.com](https://cookie-manager.stack-base.com/) | 依網域搜尋、分類、刪除與匯出網站 Cookie | Chrome 擴充功能 |
| 瀏覽器擴充 | 書籤檢測分類工作室（Bookmark Audit Studio） | [bookmark-audit.stack-base.com](https://bookmark-audit.stack-base.com/) | 批次檢測書籤連結、擷取摘要並整理標籤與資料夾 | Chrome／Edge 擴充功能 |
| 瀏覽器擴充 | TWD Rate Pulse | [fxrate.stack-base.com](https://fxrate.stack-base.com/) | 台銀即時牌告、多幣別換算、央行 5 年走勢與換匯試算 | Chrome 擴充功能 |
| Windows 桌面 | Cloud Alarm Overlay | [remind.stack-base.com](https://remind.stack-base.com/) | 本機任務、分級提醒、Google Sheets／日曆同步及健康計時工具 | Windows x64、安裝版 |
| Windows 桌面 | 螢幕熄燈守門員 | [screenoff.stack-base.com](https://screenoff.stack-base.com/) | 讓 Windows 主機保持運作，同時依閒置狀態關閉螢幕並防止通知長時間喚醒 | Windows 10／11 x64、免安裝 |
| Windows 桌面 | VideoDownloader | [videodownloader.stack-base.com](https://videodownloader.stack-base.com/) | 透過 yt-dlp 與 FFmpeg 下載影片或音訊，支援佇列、格式轉換與下載紀錄 | Windows x64、安裝版 |

## 快速開始

### 直接使用（網頁與 PWA）

1. 開啟 [https://stack-base.com/](https://stack-base.com/) 即可瀏覽與啟動全部工具。
2. 在支援 PWA 的瀏覽器（Chrome、Edge、Safari 等）點選頁首「**安裝 App**」或透過分享選單「加入主畫面」，即可離線開啟並使用 App 捷徑。

常用鍵盤快捷鍵：

| 快捷鍵 | 功能 |
| --- | --- |
| `⌘K` / `Ctrl+K` | 開啟快速指令面板（支援 `Enter` 開啟、`Shift+Enter` 看說明、`Alt+P` 釘選） |
| `/` | 跳至搜尋列即時篩選 |
| `1` – `9` | 直接開啟上方第 1–9 個釘選工具 |
| `V` | 切換「卡片檢視」與「精簡清單」 |
| `Esc` | 關閉視窗或清除搜尋條件 |

### 瀏覽器擴充功能（Chrome / Edge）

提供獨立的 Manifest V3 瀏覽器擴充版本，支援正方形圖示（`4×N`）／雙欄小卡（`2×N`）／單欄清單（`1×N`）、獨立工具顯示開關、拖曳排序、亮色／暗色／系統同步主題、自訂網址與網頁右鍵選單：

1. 下載 [stack-base-extension-v1.1.0.zip](https://github.com/bruce-yang-422/stack-base/releases/download/ext-v1.1.0/stack-base-extension-v1.1.0.zip) 並解壓縮。
2. 開啟 `chrome://extensions/`（Edge 為 `edge://extensions/`），啟用右上角「**開發人員模式**」。
3. 點選「**載入未封裝項目**」選擇解壓縮資料夾即可使用；詳細說明見 [browser-extension/README.md](browser-extension/README.md)。

### 本機執行與測試

本專案無任何第三方 npm 相依套件，只需準備 **Node.js 22+**（執行測試）與 **Python 3**（本機靜態預覽）：

```bash
git clone https://github.com/bruce-yang-422/stack-base.git
cd stack-base

# 執行自動化測試（驗證目錄資料、圖示檔、DOM 綁定、PWA Manifest 與 Service Worker）
npm test

# 啟動本機預覽伺服器（http://localhost:4173）
npm run dev
```

> 提醒：瀏覽器的 ES Modules、PWA 安裝提示與 Service Worker 離線快取需在 `https://` 或 `http://localhost` 環境下運作，請使用 `npm run dev` 預覽，勿直接雙擊開啟 `index.html`。

## 專案結構與維護

```text
stack-base/
├── .github/
│   └── workflows/
│       └── pages.yml             # 自動測試與 GitHub Pages 部署
├── assets/
│   └── tools/                   # 工具圖示
├── browser-extension/           # Chrome／Edge Manifest V3 擴充功能
│   └── README.md                # 擴充功能開發與安裝說明
├── css/
│   └── styles.css               # 淺色／深色主題與響應式版面
├── js/
│   ├── app.js                   # 主介面渲染與互動事件
│   ├── i18n.js                  # 介面翻譯與語系管理
│   ├── pwa.js                   # PWA 安裝提示、離線偵測與更新
│   ├── search.js                # 搜尋評分、篩選與排序
│   ├── storage.js               # localStorage 偏好與 JSON 備份
│   └── tools-data.js            # 工具資料與分類的單一來源
├── scripts/
│   ├── sync-extension.mjs       # 同步擴充功能的工具資料與圖示
│   └── build-extension.mjs      # 建置 dist/ 並打包 ZIP
├── tests/
│   ├── extension.test.mjs       # 擴充功能自動化測試
│   └── hub.test.mjs             # 主站自動化測試
├── index.html                   # 首頁、SEO 與主題初始化
├── manifest.webmanifest         # PWA 設定
├── offline.html                 # 離線備援頁面
├── 404.html                     # 找不到頁面時的備援
└── sw.js                        # Service Worker 快取與版本更新（SKIP_WAITING）
```

### 新增或更新工具

1. 將工具圖示（建議 192×192 PNG 或 SVG）放進 `assets/tools/`。
2. 在 [js/tools-data.js](js/tools-data.js) 的 `TOOLS_CATALOG` 新增或更新工具項目（網域歸類會依 `url` 自動判斷）。
3. 在 [sw.js](sw.js) 的 `PRECACHE_ASSETS` 同步更新圖示路徑，並遞增 `CACHE_NAME` 版本號。
4. 執行 `npm test` 確認全部驗證通過後推送至 `main`，GitHub Actions 會自動測試並發布。

## 問題回報與協助

- **入口網站本身的問題、連結異常或功能建議**：請至 [GitHub Issues](https://github.com/bruce-yang-422/stack-base/issues) 開立回報。
- **單一工具的使用問題或錯誤**：請點選該工具卡片的「詳細說明 → GitHub 原始碼」，前往對應工具的儲存庫回報，方便追蹤處理。

## 維護者與貢獻

本專案由 **[Bruce Yang（`bruce-yang-422`）](https://github.com/bruce-yang-422)** 維護。

歡迎透過 Issue 或 Pull Request 協助改善文件、修正錯字或提出體驗建議：提交變更前請先執行 `npm test` 確認所有自動化檢查皆通過。
