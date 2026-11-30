# GitHub Release 發布範本 / Release Notes Template

> 日後發布新版本時，複製本檔並更名為 `RELEASE_NOTES_vX.Y.Z.md`，修改下方區塊內的變更說明後，即可直接複製貼上至 GitHub New Release 頁面。

## Release 表單欄位 / Release Form Fields

- **Tag**：`ext-vX.Y.Z`
- **Target**：`main`
- **Release title**：`Stack Base 瀏覽器擴充功能 vX.Y.Z`
- **Attach binaries**：`stack-base-extension-vX.Y.Z.zip`（執行 `npm run release:ext` 產生於本資料夾）
- **Release label**：`None`（正式版）或 `Pre-release`（測試版）

## 複製下方內容貼至「Describe this release」

```markdown
> 一句話摘要本次版本重點。

### ✨ 新增功能
- **功能標題**：功能重點說明。

### 🔧 優化與調整
- **優化標題**：介面、效能或操作體驗調整內容。

### 🐛 問題修正
- **修正標題**：修正之問題與影響範圍（若無可移除本區塊）。

### 📦 安裝與更新方式
1. 下載下方附件 `stack-base-extension-vX.Y.Z.zip` 並解壓縮（更新時直接覆蓋原資料夾即可保留既有設定）。
2. 開啟 `chrome://extensions/`（Edge 為 `edge://extensions/`）並開啟右上角「**開發人員模式**」。
3. 初次安裝點選「**載入未封裝項目**」選擇解壓縮後的資料夾；更新版本直接點選擴充功能卡片上的「**重新載入（↻）**」。

### 🔒 隱私說明
- 本擴充功能僅申請 `storage` 與 `contextMenus` 最小權限，不讀取網頁內容、不含任何第三方追蹤碼。

---

> One-line summary of this release.

### ✨ New Features
- **Feature Title**: Summary of the new capability.

### 🔧 Improvements
- **Improvement Title**: Performance, UI, or UX enhancement details.

### 🐛 Bug Fixes
- **Fix Title**: Description of the resolved issue (remove section if none).

### 📦 Installation & Upgrade
1. Download and extract `stack-base-extension-vX.Y.Z.zip` below (overwrite your existing folder when upgrading to preserve settings).
2. Open `chrome://extensions/` (or `edge://extensions/`) and enable **Developer mode** in the top-right corner.
3. For first-time installation, click **Load unpacked** and select the extracted folder; for upgrades, click **Reload (↻)** on the extension card.

### 🔒 Privacy
- Requires only minimal `storage` and `contextMenus` permissions—zero page content access and zero third-party tracking.
```
