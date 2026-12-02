# Stack Base 瀏覽器擴充功能（Chrome / Edge）

Manifest V3 瀏覽器擴充功能版本，讓你可以從瀏覽器工具列一秒搜尋並開啟全部 Stack Base 工具，並附帶完整的後端設定頁。

## 功能一覽

### 前端 Popup（`popup/popup.html`）
- **開啟即聚焦搜尋**：按下工具列圖示或全域快捷鍵（預設 `Alt+Shift+S`／Mac `⌘+Shift+S`），直接輸入中英文名稱、用途或關鍵字即時篩選。
- **鍵盤操作**：`↑`／`↓` 切換項目、`Enter` 開啟、`Alt+P` 釘選或取消釘選；搜尋列空白時按數字鍵 `1`–`9` 可直接開啟上方對應的釘選工具。
- **三種精簡顯示方式**：支援 **正方形圖示（4×N）**、**雙欄小卡（2×N）** 與 **單欄清單（1×N）**，面板右上角與設定頁皆可一鍵切換，搭配不裁切的單列分類標籤（也可在設定頁關閉分類列）。
- **最近開啟列**：自動記錄最近使用的工具方便再次開啟。

### 後端設定頁（`options/options.html`）
- **一般與外觀**：設定淺色／深色／依系統設定、繁體中文／英文、Popup 預設檢視與排序、背景新分頁開啟、啟動後自動關閉 Popup、顯示／隱藏釘選與最近開啟區，以及是否啟用網頁右鍵選單。
- **顯示開關與排序**：每個工具（含內建 19 款網頁工具與自訂網址）皆有獨立開關控制是否顯示於前端 Popup；純 Windows 桌面工具與純 Chrome 擴充功能不列入啟動清單。支援「拖曳調整」與「上下移動」自訂全部工具順序及常用釘選 `1`–`9` 順序，也提供「全部開啟」、「僅顯示常用釘選」、「重設排序」快捷操作。
- **自訂網址**：新增、編輯或刪除自己的常用網站，支援分類、色彩標記、搜尋與釘選。
- **同步與備份**：設定透過 `chrome.storage.sync` 同步、使用紀錄僅存本機 `chrome.storage.local`；支援完整 JSON 匯出與還原，並相容直接匯入 `stack-base.com` 網頁版備份檔。

### 背景服務（`background.js`）
- 動態維護網頁右鍵選單「Stack Base 快速開啟」，即時同步你的釘選工具順序與介面語言。

## 建置、載入與打包發布

### 1. 產生開發用 `dist/` 與發布用 `.zip`

在專案根目錄執行：

```bash
# 僅同步主站工具與圖示
npm run sync:ext

# 同步、建置乾淨的 browser-extension/dist/ 並打包 browser-extension/releases/stack-base-extension-vX.Y.Z.zip
npm run build:ext

# 執行完整測試並產出 dist/ 與發布 zip（發布前推薦）
npm run release:ext
```

### 2. 在 Chrome / Edge 載入開發測試

1. 開啟瀏覽器擴充功能管理頁：`chrome://extensions/`（或 Edge `edge://extensions/`）。
2. 開啟右上角「**開發人員模式**」。
3. 點選「**載入未封裝項目**」，選擇 **`browser-extension/dist/`** 即可使用（更新版本後重跑 `npm run build:ext` 並按重新載入 `↻`）。

### 3. 目錄說明
- `browser-extension/dist/`：乾淨的未封裝執行目錄（已列於 `.gitignore`，專供瀏覽器開發人員模式直接載入）。
- `browser-extension/releases/`：存放封裝好的 `.zip`（已列於 `.gitignore`）以及 GitHub Release 範本與各版本發布文案（`RELEASE_NOTES_*.md` 納入版控）。
