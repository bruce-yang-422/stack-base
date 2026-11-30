# GitHub Release — Stack Base 瀏覽器擴充功能 v1.0.0

## Release 表單欄位 / Release Form Fields

- **Tag**：`ext-v1.0.0`
- **Target**：`main`
- **Release title**：`Stack Base 瀏覽器擴充功能 v1.0.0`
- **Attach binaries**：`stack-base-extension-v1.0.0.zip`

## 複製下方內容貼至「Describe this release」

```markdown
> Stack Base 瀏覽器擴充功能首發版本！從瀏覽器工具列快速搜尋並開啟全部 17 款 `*.stack-base.com` 本機優先工具，提供工具顯示開關、拖曳排序、亮色／暗色／系統同步主題與自訂網址管理。

### ✨ 主要功能
- **工具面板快速開啟**：提供 **正方形圖示（4×N）**、**雙欄小卡（2×N）** 與 **單欄清單（1×N）** 三種顯示方式（支援快捷鍵 `Alt+Shift+S`／Mac `⌘+Shift+S`），開啟即自動聚焦搜尋，支援方向鍵、`Enter` 開啟、`Alt+P` 釘選、數字鍵 `1`–`9` 直接開啟置頂釘選工具，並附精簡單列分類。
- **顯示開關與自訂排序**：在設定頁可用開關決定每個工具是否顯示於工具面板，並支援拖曳與上下按鈕調整全部工具與常用釘選順序，另提供「全部開啟」、「只顯示常用釘選」、「重設排序」快捷操作。
- **同步主題（亮色／暗色／系統）**：工具面板與設定頁即時雙向同步外觀主題，支援亮色、暗色與依系統自動切換。
- **自訂常用網址**：可新增、編輯與刪除其他常用網站（含所屬分類與圖示顏色），同樣支援搜尋、釘選與顯示開關。
- **網頁右鍵選單快速開啟**：在任意網頁按右鍵即可直接開啟 Stack Base 總入口或已釘選工具，順序隨設定即時同步。
- **同步與 JSON 備份還原**：設定隨瀏覽器帳號自動同步、使用紀錄留在本機，並支援匯入 `stack-base.com` 網頁版設定備份檔。

### 📦 安裝方式
1. 下載下方附件 `stack-base-extension-v1.0.0.zip` 並解壓縮。
2. 開啟 `chrome://extensions/`（Edge 為 `edge://extensions/`）並啟用右上角「**開發人員模式**」。
3. 點選「**載入未封裝項目**」，選擇解壓縮後的資料夾即可使用。

### 🔒 隱私與權限
- 僅申請 `storage`（儲存設定）與 `contextMenus`（右鍵選單）兩項最小權限，不讀取瀏覽分頁內容、無任何第三方分析或追蹤。

---

> Initial release of the Stack Base browser extension! Search and launch all 17 local-first `*.stack-base.com` tools right from your toolbar, complete with per-tool visibility switches, drag-and-drop ordering, custom links, and context menus.

### ✨ Highlights
- **Toolbar Popup Launcher**: Auto-focused instant search (`Alt+Shift+S` / `⌘+Shift+S`), full keyboard navigation (`↑↓`, `Enter`, `Alt+P`, `1`–`9` pinned hotkeys), Compact List & 2-Column Grid views, and one-click URL copy.
- **Options Page with Per-Tool Switches & Custom Ordering**: Toggle each tool on or off for the Popup, drag-and-drop or move items up/down to customize both pinned and full tool order, plus batch controls (*Enable All*, *Pinned Only*, *Reset Order*).
- **Custom Links**: Add, edit, and organize your own frequently visited sites with color badges and categories.
- **Dynamic Right-Click Context Menu**: Launch Stack Base Hub or pinned tools from any page, automatically synced with your pinned order.
- **Sync & Portable JSON Backup**: Syncs preferences via `chrome.storage.sync`, keeps usage logs locally in `chrome.storage.local`, and supports importing backups from the `stack-base.com` web hub.

### 📦 Installation
1. Download and extract `stack-base-extension-v1.0.0.zip` below.
2. Open `chrome://extensions/` (or `edge://extensions/`) and enable **Developer mode**.
3. Click **Load unpacked** and select the extracted folder.

### 🔒 Privacy & Permissions
- Uses only minimal `storage` and `contextMenus` permissions—no page reading, no remote telemetry.
```
