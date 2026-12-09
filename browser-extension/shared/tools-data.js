/**
 * Stack Base — Tool Catalog Data
 *
 * Source of truth for all tools displayed on Stack Base Hub.
 * Adding a new tool: append one object to TOOLS_CATALOG and place its icon in assets/tools/.
 */

export const SITE_META = {
  brand: 'Stack Base',
  domain: 'stack-base.com',
  url: 'https://stack-base.com/',
  author: 'Bruce Yang',
  githubProfile: 'https://github.com/bruce-yang-422',
  catalogUpdated: '2026-12-02',
  defaultPins: ['parchment', 'pdf-batch-unlocker', 'blankflow', 'switch-image'],
};

export const CATEGORIES = [
  { id: 'all', zh: '全部工具', en: 'All Tools' },
  { id: 'text', zh: '文字與閱讀', en: 'Text & Reading' },
  { id: 'image', zh: '圖片與設計', en: 'Image & Design' },
  { id: 'docs', zh: '文件與條碼', en: 'Docs & Codes' },
  { id: 'browser', zh: '連結與瀏覽器', en: 'Links & Browser' },
  { id: 'life', zh: '生活與財務', en: 'Life & Finance' },
];

export const PLATFORM_TAGS = [
  { id: 'web', zh: '網頁版', en: 'Web App' },
  { id: 'pwa', zh: 'PWA', en: 'PWA' },
  { id: 'extension', zh: 'Chrome 擴充功能', en: 'Chrome Extension' },
  { id: 'android', zh: 'Android 應用程式', en: 'Android App' },
];

export const TOOLS_CATALOG = [
  // Text & Reading (文字與閱讀)
  {
    id: 'blankflow',
    name: { zh: 'BlankFlow', en: 'BlankFlow' },
    subtitle: { zh: '社群貼文空白換行工具', en: 'Social Post Spacing Formatter' },
    category: 'text',
    url: 'https://blankflow.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/blankflow',
    icon: 'assets/tools/blankflow.png',
    accent: '#3A66F7',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '保留社群貼文空白行、中英數自動加空格、全半形轉換與字數統計。',
      en: 'Preserve blank lines on Facebook, IG & Threads with CJK spacing, width conversion, and word count.',
    },
    description: {
      zh: '解決 Facebook、Instagram、Threads 等平台自動壓縮空白行的問題，在空白行插入零寬空白字元；同時內建中英數間距排版、全形／半形轉換與即時字數統計。',
      en: 'Fixes blank-line collapsing on Facebook, Instagram, and Threads by injecting zero-width spaces, plus automatic CJK/Latin spacing, full/half-width conversion, and live character stats.',
    },
    highlights: {
      zh: [
        '轉換後直接複製，貼上 FB／IG／Threads 不跑版',
        '內建中英數自動留白與全半形標點整理',
        '保留操作歷史紀錄與即時字數／行數統計',
      ],
      en: [
        'One-click zero-width spacing ready for FB, IG, and Threads',
        'Automatic CJK-Latin spacing and full/half-width normalization',
        'Local clipboard history and instant character/line counter',
      ],
    },
    privacy: {
      zh: '文字全程在瀏覽器本機處理，免帳號、不會上傳。',
      en: 'All text stays in your browser—no account, no server upload.',
    },
    tech: ['Vanilla JS', 'PWA', 'Service Worker'],
    keywords: ['空行', '換行', '排版', 'fb', 'ig', 'threads', 'instagram', 'facebook', '全形', '半形', '字數', '社群', '文案', 'blank', 'spacing'],
  },
  {
    id: 'english_case_converter',
    name: { zh: "英文命名與大小寫轉換工具", en: "English Case Converter" },
    subtitle: { zh: "英文文字與程式命名格式", en: "Letter case and identifier formatting" },
    summary: { zh: "快速轉換英文大小寫與 snake_case，即時查看字元、單字與行數。", en: "Convert English text to uppercase, lowercase, or snake_case and see live character, word, and line counts." },
    description: { zh: "整理英文標題、變數名稱或資料庫欄位，設定字元上限後即可查看剩餘或超出字數。", en: "Format headings, variable names, and database fields. Set a character limit to see how much room remains or how far over you are." },
    highlights: { zh: ["支援大小寫、首字母及命名格式轉換","一鍵複製或以自訂檔名下載 TXT"], en: ["Convert letter case and naming styles","Copy the result or download a TXT file with a custom name"] },
    privacy: { zh: "文字全程在瀏覽器本機處理。", en: "Text is processed locally in your browser." },
    category: 'text',
    url: 'https://tool-a01.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/english_case_converter',
    icon: 'assets/tools/english_case_converter.ico',
    accent: '#0F766E',
    platforms: ['web'],
    isWebApp: true,
    tech: ['HTML', 'CSS', 'Vanilla JS'],
    keywords: ["英文","大小寫","命名","字數","snake_case","uppercase","lowercase","case converter"],
  },
  {
    id: 'line-msg-width-sim',
    name: { zh: 'LINE 訊息排版', en: 'LINE Message Layout' },
    subtitle: { zh: '氣泡預覽、逐行寬度分析與智慧拆行', en: 'Chat Bubble Preview, Width Check & Smart Wrapping' },
    category: 'text',
    url: 'https://bubble.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/line-msg-width-sim',
    icon: 'assets/tools/line-msg-width-sim.svg',
    accent: '#06C755',
    platforms: ['web'],
    isWebApp: true,
    summary: {
      zh: '發送前即時預覽 LINE 訊息氣泡與逐行寬度，一鍵智慧拆行、管理多份草稿，並支援 BYOK AI 斷行。',
      en: 'Preview LINE chat bubbles and per-line widths before sending, apply smart line breaks, manage drafts, and optionally use BYOK AI.',
    },
    description: {
      zh: '專為 LINE 純文字通知打造的排版工作區，提供窄版、標準、寬版三種氣泡即時預覽，並以字素叢集估算中英混排、全形標點與複合 Emoji 寬度；內建條列優先的「智慧拆行」與「全文拆行」、多份草稿暫存，並可自備 Gemini、OpenAI 或 Claude 金鑰輔助斷行。',
      en: 'A plain-text layout workspace for LINE messages with narrow, standard, and wide chat bubble previews. Estimates per-line widths by grapheme clusters across CJK, Latin, full-width punctuation, and compound emoji, with rule-based Smart Wrap, Wrap All, multiple local drafts, and optional BYOK Gemini, OpenAI, or Claude wrapping.',
    },
    highlights: {
      zh: [
        '窄版、標準、寬版三種 LINE 氣泡即時預覽與逐行折行警示',
        '規則式「智慧拆行」與「全文拆行」，預覽確認後才取代原文',
        '支援多份本機草稿、中英日介面及自備 API 金鑰 AI 拆行',
      ],
      en: [
        'Real-time narrow, standard, and wide LINE bubble previews with wrap alerts',
        'Rule-based Smart Wrap and Wrap All with safe preview before saving',
        'Multiple browser drafts, zh/en/ja UI, and optional BYOK AI line breaking',
      ],
    },
    privacy: {
      zh: '草稿與規則式拆行完全在瀏覽器本機處理；選用的 AI 金鑰僅存於 localStorage，呼叫時直接傳送給所選服務。',
      en: 'Drafts and rule-based wrapping run locally in your browser; optional BYOK API keys stay in localStorage and call your chosen provider directly.',
    },
    tech: ['HTML', 'Tailwind CSS', 'Vanilla JS', 'BYOK AI'],
    keywords: ['line', '訊息', '排版', '氣泡', '換行', '拆行', '斷行', '寬度', '文案', 'bubble', 'wrap', 'message', 'layout', 'ai', 'emoji'],
  },
  {
    id: 'parchment',
    name: { zh: 'Parchment', en: 'Parchment' },
    subtitle: { zh: '本機 Markdown／TXT 唯讀閱讀器', en: 'Local-First Markdown & Text Reader' },
    category: 'text',
    url: 'https://parchment.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/parchment',
    icon: 'assets/tools/parchment.png',
    accent: '#9A5B25',
    platforms: ['web', 'pwa', 'extension', 'android'],
    isWebApp: true,
    summary: {
      zh: '在本機唯讀瀏覽 Markdown／純文字筆記，支援檔案樹、Wiki Links、全文搜尋與圖表。',
      en: 'Read-only local Markdown/TXT viewer with file tree, Wiki Links, full-text search, Mermaid & KaTeX.',
    },
    description: {
      zh: '免上傳的本機筆記閱讀器，唯讀開啟 .md 與 .txt 筆記資料夾，內建檔案樹、全文搜尋、Wiki Links、內嵌筆記、標籤、雙向連結、文章目錄，並完整支援 KaTeX 數學式、Mermaid 與 Graphviz 圖表顯示；橫跨網頁 PWA、Chrome／Edge 擴充功能與 Flutter Android App。',
      en: 'Read-only local Markdown & TXT vault reader supporting folder trees, full-text search, Wiki Links, embeds, backlinks, TOC, KaTeX, Mermaid, and Graphviz—available on Web PWA, Chrome/Edge, and Android.',
    },
    highlights: {
      zh: [
        '支援檔案樹、全文搜尋、Wiki Links、雙向連結與文章目錄',
        '內建程式碼語法標示、KaTeX 數學公式、Mermaid 與 Graphviz 圖表',
        '支援多平台：網頁 PWA、Chrome／Edge 擴充功能與 Android 應用程式（9 種語言）',
      ],
      en: [
        'Folder tree, full-text search, Wiki Links, backlinks, and live TOC',
        'Renders syntax highlighting, KaTeX math, Mermaid & Graphviz diagrams',
        'Available across Web PWA, Chrome/Edge extension, and Android App (9 locales)',
      ],
    },
    privacy: {
      zh: '以瀏覽器本機檔案權限唯讀開啟，文件絕不離開你的裝置。',
      en: 'Opens local files read-only in your browser—notes never leave your device.',
    },
    tech: ['Vanilla JS', 'PWA', 'Chrome MV3', 'Flutter Android'],
    keywords: ['markdown', 'md', 'txt', '筆記', '閱讀器', 'obsidian', 'wiki', 'mermaid', 'katex', 'notes', 'reader', 'android', '文件'],
  },

  // Image & Design (圖片與設計)
  {
    id: 'image-merger',
    name: { zh: 'Image Merger', en: 'Image Merger' },
    subtitle: { zh: '多圖拼接與自動分段輸出', en: 'Multi-Image Stitching & Slicing' },
    category: 'image',
    url: 'https://image-merger.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/image-merger',
    icon: 'assets/tools/image-merger.png',
    accent: '#0891B2',
    platforms: ['web'],
    isWebApp: true,
    summary: {
      zh: '最多 50 張圖片拖曳排序，支援直向、橫向或網格合併，以及自動分段與 ZIP 下載。',
      en: 'Merge up to 50 images vertically, horizontally, or in grids with slicing and ZIP export.',
    },
    description: {
      zh: '上傳最多 50 張 JPG／PNG／WebP 圖片並拖曳排序，可自由選擇直向長圖、橫向拼接或網格拼貼，也能微調尺寸、DPI、背景色、圓角、間距與固定高度切段，多段結果可直接壓縮為 ZIP 下載；另附 Python CLI 批次工具。',
      en: 'Drag-and-sort up to 50 JPG/PNG/WebP images into vertical, horizontal, or grid layouts with custom DPI, margins, rounded corners, fixed slicing, and ZIP download—plus a Python CLI companion.',
    },
    highlights: {
      zh: [
        '支援直向、橫向與自訂網格拼接，拖曳即可調整順序',
        '可設尺寸、DPI、圓角、背景色與固定分段輸出並下載 ZIP',
        '網頁版互動預覽搭配 Python CLI 批次處理流程',
      ],
      en: [
        'Vertical, horizontal, and grid layouts with drag-and-drop sorting',
        'Configurable DPI, corners, spacing, fixed slicing, and ZIP archive',
        'Interactive web workspace paired with a Python CLI pipeline',
      ],
    },
    privacy: {
      zh: '圖片合併與分段皆在瀏覽器端即時運算處理，不會上傳圖片。',
      en: 'All image compositing and slicing execute client-side.',
    },
    tech: ['Vanilla JS', 'Canvas', 'Python CLI'],
    keywords: ['合併', '拼圖', '長圖', '圖片', 'merge', 'stitch', 'grid', 'collage', 'zip', '切片', '截圖'],
  },
  {
    id: 'image_palette_studio',
    name: { zh: '圖片色票工作室', en: 'Image Palette Studio' },
    subtitle: { zh: '圖片取色、調和配色與設計匯出', en: 'Color Extraction & Design Token Studio' },
    category: 'image',
    url: 'https://palette.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/image-palette-studio',
    icon: 'assets/tools/image_palette_studio.png',
    accent: '#8B5CF6',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '圖片 K-means++ 取色、手動吸色、Oklch 調和配色、WCAG 對比檢測與多格式匯出。',
      en: 'K-means++ extraction, manual eyedropper, Oklch harmonies, WCAG checks, and design exports.',
    },
    description: {
      zh: '上傳圖片即可用 K-means++ 演算法自動萃取出主色票，支援手動取樣、Oklch 風格調和配色、WCAG 無障礙對比檢驗與色盲模擬，並匯出為設計與前端開發格式。',
      en: 'Extract dominant palettes via K-means++, sample pixels manually, build Oklch harmonies, verify WCAG contrast & color-blindness simulations, and export ready-to-use swatches.',
    },
    highlights: {
      zh: [
        'K-means++ 自動取色搭配手動精準取樣與 Oklch 配色引擎',
        '內建 WCAG 對比度檢查與多種色覺障礙模擬',
        '匯出 PNG、JPG、SVG、ASE、ACO、JSON、CSS 與 Tailwind v3／v4',
      ],
      en: [
        'K-means++ extraction, manual sampling, and Oklch harmony engine',
        'Built-in WCAG contrast verification and color-blindness preview',
        'Export PNG, JPG, SVG, ASE, ACO, JSON, CSS & Tailwind v3/v4',
      ],
    },
    privacy: {
      zh: '圖片解碼與色彩運算完全於瀏覽器本機完成，不上傳雲端。',
      en: 'Image decoding and palette computation happen 100% locally in your browser.',
    },
    tech: ['Vanilla JS', 'Canvas', 'Oklch', 'PWA'],
    keywords: ['色票', '取色', '配色', '顏色', 'color', 'palette', 'swatch', 'tailwind', 'wcag', 'oklch', 'css', 'ase', 'aco', '設計'],
  },
  {
    id: 'switch-image',
    name: { zh: 'Switch Image', en: 'Switch Image' },
    subtitle: { zh: '萬能圖片格式批次互轉工作站', en: 'All-in-One Batch Image Converter' },
    category: 'image',
    url: 'https://switchimage.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/Switch-Image',
    icon: 'assets/tools/switch-image.png',
    accent: '#2563EB',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '支援 14 類輸入（含 HEIC）與 9 種輸出，整合縮放、品質、浮水印、電商尺寸與 ZIP 下載。',
      en: 'Convert 14 input formats (incl. HEIC) to 9 outputs with resize, watermarks, presets & ZIP.',
    },
    description: {
      zh: '100% 於瀏覽器端執行的批次圖片轉檔工具，支援 HEIC 等 14 類輸入格式與 BMP／GIF／ICO／SVG／WebP 等 9 種輸出，內建縮放、品質壓縮、批次命名、前後比較、浮水印、電商尺寸範本與 ZIP 下載。',
      en: '100% client-side batch converter supporting 14 inputs (including HEIC) and 9 outputs (WebP, PNG, JPG, ICO, SVG, GIF, BMP, etc.), with resizing, renaming, before/after compare, watermarks, and e-commerce templates.',
    },
    highlights: {
      zh: [
        '支援 HEIC 等 14 類輸入與 9 種輸出格式，含 ICO／SVG 編碼',
        '內建縮放、品質調整、浮水印、前後比較與電商尺寸範本',
        '批次轉換後可直接下載 ZIP，免登入也不用排隊等候',
      ],
      en: [
        '14 input formats (incl. HEIC) and 9 outputs including ICO & SVG',
        'Resize, quality tuning, watermarks, visual compare & e-commerce presets',
        'Batch convert and download as a single ZIP with zero server queues',
      ],
    },
    privacy: {
      zh: '100% 於瀏覽器本機解碼與轉檔，原圖不會離開你的電腦。',
      en: '100% client-side decoding & encoding—photos never leave your machine.',
    },
    tech: ['Vanilla JS', 'HEIC Decoder', 'PWA'],
    keywords: ['圖片', '轉檔', '格式', '壓縮', '縮放', '浮水印', 'heic', 'webp', 'png', 'jpg', 'ico', 'svg', 'convert', 'image', '批次'],
  },
  {
    id: 'tw-id-photo-diy',
    name: { zh: '台灣證件照 DIY', en: 'Taiwan ID Photo DIY' },
    subtitle: { zh: '證件照裁切與 4×6 吋沖印排版', en: 'ID Photo Cropper & 4×6 Print Layout' },
    category: 'image',
    url: 'https://idphoto.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/tw-id-photo-diy',
    icon: 'assets/tools/tw-id-photo-diy.svg',
    accent: '#0F766E',
    platforms: ['web'],
    isWebApp: true,
    summary: {
      zh: '依台灣證件規格裁切照片，下載單張 JPG 或 300 DPI 的 4×6 吋沖印排版。',
      en: 'Crop photos to Taiwan ID specifications and export a single JPG or 300 DPI 4×6 print sheet.',
    },
    description: {
      zh: '在瀏覽器內依護照、身分證、健保卡、台胞證、駕照、美國簽證與通用 2 吋半身照規格裁切照片，以頭頂、下顎和眼睛參考線協助對齊，再輸出單張證件照或可沖印的 4×6 吋排版。',
      en: 'Crop photos in your browser for Taiwan passports, national IDs, NHI cards, Mainland Travel Permits, driver licenses, U.S. visas, and general 2-inch portraits. Alignment guides help position the head and eyes before exporting a single photo or printable 4×6 sheet.',
    },
    highlights: {
      zh: [
        '支援 7 類常用證件規格與頭頂、下顎、眼睛對齊參考線',
        '輸出單張 JPG 或 300 DPI 的 4×6 吋沖印排版',
        '8 種介面語言、深淺色模式與手機觸控操作',
      ],
      en: [
        'Seven common document formats with head, chin, and eye alignment guides',
        'Export a single JPG or a print-ready 300 DPI 4×6 sheet',
        'Eight interface languages, dark mode, and touch-friendly controls',
      ],
    },
    privacy: {
      zh: '照片全程只在瀏覽器本機處理，不會上傳到伺服器。',
      en: 'Photos are processed entirely in your browser and never uploaded.',
    },
    tech: ['HTML', 'CSS', 'Vanilla JS', 'Canvas'],
    keywords: ['證件照', '護照', '身分證', '健保卡', '駕照', '簽證', '大頭照', '4x6', '沖印', '裁切', 'id photo', 'passport photo', 'visa photo', 'photo crop'],
  },

  // Docs & Codes (文件與條碼)
  {
    id: 'pdf-batch-unlocker',
    name: { zh: 'PDF 本機工具箱', en: 'Local PDF Toolbox' },
    subtitle: { zh: 'WASM 驅動的本機 PDF 解鎖與整理', en: 'WASM-Powered Local PDF Utilities' },
    category: 'docs',
    url: 'https://pdf.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/pdf-batch-unlock',
    icon: 'assets/tools/pdf-batch-unlocker.png',
    accent: '#DC2626',
    platforms: ['web', 'pwa', 'extension'],
    isWebApp: true,
    summary: {
      zh: 'PDF 解鎖、合併、分割、旋轉等本機工具箱，透過 WebAssembly 全程免上傳。',
      en: 'Unlock, merge, split, and rotate PDFs locally in your browser via WebAssembly.',
    },
    description: {
      zh: '透過 WebAssembly 在瀏覽器本機完成 PDF 批次解鎖、合併、分割、旋轉與頁面整理，不必把敏感合約或帳單上傳至第三方伺服器；同時提供網頁 PWA 與 Chrome／Edge 擴充功能。',
      en: 'Process PDFs—unlock, merge, split, and rotate—entirely inside your browser using WebAssembly without uploading sensitive documents. Ships as a Web PWA and Chrome/Edge extension.',
    },
    highlights: {
      zh: [
        '支援 PDF 批次解鎖、合併、分割、旋轉等常見文書整理',
        '以 WebAssembly 在本機高速運算，完全離線也能使用',
        '同時提供網頁 PWA 與瀏覽器擴充功能版本',
      ],
      en: [
        'Batch unlock, merge, split, and rotate PDFs effortlessly',
        'Fast offline processing powered by in-browser WebAssembly',
        'Available as both an installable Web PWA and browser extension',
      ],
    },
    privacy: {
      zh: '檔案全程在本機記憶體處理，絕不上傳。請僅處理已授權文件。',
      en: 'Files stay in local memory with zero uploads. Use only on authorized documents.',
    },
    tech: ['WebAssembly', 'PWA', 'Chrome MV3'],
    keywords: ['pdf', '解鎖', '解密', '合併', '分割', '旋轉', 'unlock', 'merge', 'split', 'rotate', 'wasm', '文件', '帳單'],
  },
  {
    id: 'accounting_hr_forms',
    name: { zh: '表單填寫中心', en: 'Office Forms Center' },
    subtitle: { zh: '行政人事、財務請款與採購列印表單', en: 'HR, Expense & Procurement Printable Forms' },
    category: 'docs',
    url: 'https://office-forms.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/accounting_hr_forms',
    icon: 'assets/tools/accounting_hr_forms.png',
    accent: '#B65C22',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '整合請假、請款、加班、出差、採購、收據、支出證明等 12 種行政財務表單，支援草稿、範本與 A5／A4 列印。',
      en: '12 printable HR, accounting & procurement forms (leave, reimbursement, receipts, PO) with drafts, templates & offline PWA.',
    },
    description: {
      zh: '專為日常行政、財務核銷與採購作業設計的純前端表單工具，涵蓋請假單、請款單、加班單、出差單、採購申請與驗收單、免用統一發票收據、簡便式收據、支出證明單、公出單、零用金與物品領用單共 12 種表單；內建中文大寫金額計算、簽核欄自訂、常用資料、草稿／範本庫與空白手寫單列印。',
      en: 'Client-side workspace covering 12 office forms across HR attendance, reimbursements/receipts, and procurement. Features automatic Chinese numeral totals, customizable approval blocks, saved profiles, drafts/templates, blank-sheet printing, and JSON backup.',
    },
    highlights: {
      zh: [
        '涵蓋人事差勤、財務核銷、採購驗收共 12 種常用紙本／PDF 表單',
        '自動計算時數、稅額與中文大寫金額，支援 A5／A4 版型與空白單列印',
        '內建常用資料、簽核欄自訂、草稿／範本庫與完整 JSON 備份還原',
      ],
      en: [
        '12 everyday forms across HR attendance, accounting receipts, and procurement',
        'Automatic hours, tax & Chinese numeral totals with A5/A4 and blank-form printing',
        'Saved contact profiles, custom sign-off blocks, drafts/templates & JSON backup',
      ],
    },
    privacy: {
      zh: '表單內容、個人資料與範本全部儲存在瀏覽器本機，不需後端伺服器。',
      en: 'All form entries, saved profiles, and templates remain locally in your browser with no backend.',
    },
    tech: ['Vanilla JS', 'PWA', 'Print Layout', 'JSON Backup'],
    keywords: ['表單', '請假', '請款', '加班', '出差', '採購', '收據', '支出證明', '公出', '零用金', '領用', '驗收', '行政', '人事', '會計', '報帳', '列印', 'forms', 'hr', 'accounting', 'receipt', 'office'],
  },
  {
    id: 'paperscale',
    name: { zh: "紙尺 PaperScale", en: "PaperScale" },
    subtitle: { zh: "紙張與相片尺寸比較", en: "Paper and photo size comparison" },
    summary: { zh: "比較紙張和相片尺寸，並依 DPI 換算 mm、cm、英吋與像素。", en: "Compare paper and photo sizes and convert between mm, cm, inches, and pixels at a chosen DPI." },
    description: { zh: "以疊加方式比較最多四種尺寸，涵蓋 ISO、台灣常用紙規、北美 ANSI 及相片尺寸。", en: "Overlay up to four sizes from ISO, Taiwanese print formats, North American ANSI, and common photo prints." },
    highlights: { zh: ["校準螢幕後以 1:1 顯示","自訂 DPI、反推列印尺寸並下載 SVG"], en: ["Calibrate your screen for a 1:1 preview","Calculate print sizes from pixels and download an SVG"] },
    privacy: { zh: "尺寸換算與圖形產生皆在瀏覽器內完成。", en: "Conversions and previews run in your browser." },
    category: 'docs',
    url: 'https://paperscale.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/paperscale',
    icon: 'assets/tools/paperscale.svg',
    accent: '#2563EB',
    platforms: ['web'],
    isWebApp: true,
    tech: ['HTML', 'CSS', 'Vanilla JS', 'SVG'],
    keywords: ["紙張","紙尺","相片","印刷","DPI","paper","A4","photo","pixels"],
  },
  {
    id: 'qrforge',
    name: { zh: 'QRForge', en: 'QRForge' },
    subtitle: { zh: '單張／批次 QR Code 與條碼標籤工坊', en: 'Single & Batch QR / Barcode Label Studio' },
    category: 'docs',
    url: 'https://qrforge.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/qrforge',
    icon: 'assets/tools/qrforge.png',
    accent: '#005CAF',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '網址、vCard、WiFi 等單張／CSV 批次 QR Code 與條碼產生、支援標籤紙排版列印。',
      en: 'Generate single or CSV/Excel batch QR codes & barcodes with printable label sheets.',
    },
    description: {
      zh: '涵蓋網址、純文字、Wi-Fi、vCard 名片、Email、電話、簡訊等格式，不僅能單張加標題與自選字型，也支援匯入 CSV／Excel 批次產生 QR Code、條碼與標籤紙排版列印。',
      en: 'Create URL, text, WiFi, vCard, email, phone, and SMS QR codes plus barcodes—individually with custom captions/fonts or in bulk from CSV/Excel ready for label-sheet printing.',
    },
    highlights: {
      zh: [
        '支援網址、Wi-Fi、vCard、Email、電話、簡訊與條碼格式',
        '匯入 CSV／Excel 批次產生 QR Code，直接輸出標籤紙列印版型',
        '可自訂標題與字型，另附 Python 批次處理工具',
      ],
      en: [
        'Supports URL, WiFi, vCard, Email, phone, SMS QR codes & barcodes',
        'Bulk CSV/Excel import with printable label-sheet layouts',
        'Custom titles & fonts, plus optional Python batch tooling',
      ],
    },
    privacy: {
      zh: '所有 QR Code 編碼、試算表解析與排版皆在瀏覽器本機完成。',
      en: 'All encoding, spreadsheet parsing, and layout run locally in-browser.',
    },
    tech: ['Vanilla JS', 'PWA', 'Python CLI'],
    keywords: ['qr', 'qrcode', 'barcode', '條碼', '二維碼', '批次', 'csv', 'excel', '標籤', '列印', 'vcard', '名片'],
  },
  {
    id: 'wifi_qr_code_generator',
    name: { zh: 'WiFi QR Code Generator', en: 'WiFi QR Code Generator' },
    subtitle: { zh: '常用 Wi-Fi QR Code 卡片與向量匯出', en: 'Printable Wi-Fi Cards & Vector Export' },
    category: 'docs',
    url: 'https://wifiqr.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/wifi-qr-code-generator',
    icon: 'assets/tools/wifi_qr_code_generator.svg',
    accent: '#1468ED',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '支援 2.4G／5G／Wi-Fi 7 MLO 與訪客網路，提供 A4／A5 列印、PNG、SVG 與 K100 EPS 匯出。',
      en: 'Create 2.4G/5G/Wi-Fi 7 MLO QR cards with A4/A5 print layouts, PNG, SVG & K100 EPS export.',
    },
    description: {
      zh: '快速為居家、門市或辦公室建立訪客連線 QR Code，支援 2.4 GHz、5 GHz、Wi-Fi 7 MLO 與常用網路管理，可輸出 A4／A5／雙 A5 列印版、PDF、分享圖、SVG 及印刷用 K100 EPS，並支援 CSV／Excel 匯入與 8 種介面語言。',
      en: 'Generate scannable QR cards for 2.4GHz, 5GHz, Wi-Fi 7 MLO & guest networks. Export A4/A5 prints, PDF, transparent PNG, SVG, and print-ready K100 EPS, with CSV/Excel import and 8 languages.',
    },
    highlights: {
      zh: [
        '支援 2.4 GHz、5 GHz、Wi-Fi 7 MLO 與多組常用網路管理',
        '輸出 A4／A5 列印卡片、PDF、透明 PNG、SVG 與印刷用 K100 EPS',
        '內建 CSV 備份、Excel／Numbers 匯入及 8 種介面語言',
      ],
      en: [
        'Supports 2.4 GHz, 5 GHz, Wi-Fi 7 MLO & saved network presets',
        'Exports A4/A5 print sheets, PDF, transparent PNG, SVG & K100 EPS',
        'CSV backup, Excel/Numbers import & 8 interface languages',
      ],
    },
    privacy: {
      zh: 'SSID 與密碼全程僅於瀏覽器本機編碼，絕不傳送至任何伺服器。',
      en: 'SSIDs and Wi-Fi passwords are encoded strictly locally in your browser.',
    },
    tech: ['Vanilla JS', 'PWA', 'SVG / EPS'],
    keywords: ['wifi', 'wi-fi', 'qr', '網路', '訪客', '密碼', '列印', 'eps', 'svg', 'mlo', '卡片', '門市'],
  },

  // Links & Browser (連結與瀏覽器)
  {
    id: 'clean_url_extension',
    name: { zh: 'Clean URL（乾淨連結）', en: 'Clean URL' },
    subtitle: { zh: '追蹤參數清理工具', en: 'Tracking Parameter Stripper' },
    category: 'browser',
    url: 'https://cleanlink.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/clean-url-extension',
    storeUrl: 'https://chromewebstore.google.com/detail/clean-url%EF%BD%9C%E4%B9%BE%E6%B7%A8%E9%80%A3%E7%B5%90/ecfnblelamnokaknaepkjbhbckmakkka',
    icon: 'assets/tools/clean_url_extension.png',
    accent: '#0EA5E9',
    platforms: ['web', 'pwa', 'extension'],
    isWebApp: true,
    summary: {
      zh: '移除 UTM、fbclid 等追蹤參數，一鍵複製乾淨可分享的網址。',
      en: 'Strip UTM and tracking query parameters to copy clean, shareable links.',
    },
    description: {
      zh: '共用清理核心同時支援網頁版操作與 Chrome／Edge 擴充功能右鍵快速複製，幫你在分享連結前移除冗長的 UTM 與廣告追蹤參數。',
      en: 'Shared URL-cleaning core powering both a browser web app and Chrome/Edge right-click context menu to strip tracking parameters before sharing.',
    },
    highlights: {
      zh: [
        '即時偵測並清除 UTM、廣告來源與多餘追蹤參數',
        '擴充功能支援右鍵選單一鍵複製乾淨連結',
        '網頁版可安裝為 PWA，手機電腦隨時貼上清理',
      ],
      en: [
        'Instantly strips UTM, ad attribution, and referral clutter',
        'Right-click context menu in Chrome & Edge for one-click copy',
        'Installable PWA for quick link cleaning on desktop and mobile',
      ],
    },
    privacy: {
      zh: '網址解析全程於本機執行，不會傳送任何瀏覽紀錄。',
      en: 'URLs are parsed locally with zero telemetry or browsing logs.',
    },
    tech: ['Vanilla JS', 'Chrome MV3', 'PWA'],
    keywords: ['utm', 'url', 'link', '連結', '網址', '乾淨', '追蹤', '清除', 'fbclid', 'share', '分享', 'cleanlink'],
  },

  // Life & Finance (生活與財務)
  {
    id: 'stm-cycle-calculator',
    name: { zh: '週期與體溫計算器', en: 'Cycle & BBT Calculator' },
    subtitle: { zh: '月經週期、基礎體溫與排卵紀錄', en: 'Menstrual Cycle & Basal Body Temp Tracker' },
    category: 'life',
    url: 'https://cycle-bbt.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/cycle-bbt-calculator',
    icon: 'assets/tools/stm-cycle-calculator.png',
    accent: '#E11D48',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '記錄月經週期與基礎體溫、日曆檢視、排卵估算、多語系與本機備份分享。',
      en: 'Track menstrual cycles and BBT with calendar views, ovulation estimates, 9 locales & backups.',
    },
    description: {
      zh: '以 Vue 3 與 TypeScript 打造的隱私優先週期紀錄 PWA，支援日曆與歷史趨勢檢視、基礎體溫紀錄、排卵與關鍵日期估算、本機備份還原，並內建 9 種介面語言。',
      en: 'Privacy-first Vue 3 + TypeScript PWA for tracking cycles and basal body temperature, viewing calendar history, estimating ovulation windows, exporting backups, and switching across 9 languages.',
    },
    highlights: {
      zh: [
        '整合週期日曆、基礎體溫紀錄、歷史趨勢與估算日期',
        '支援 9 種介面語言，可自行匯出與還原備份檔',
        '僅供個人紀錄與參考使用（不能取代專業醫療診斷）',
      ],
      en: [
        'Calendar view, BBT logging, history tracking, and date estimates',
        '9-language interface with portable backup & restore',
        'Personal reference log only—not a substitute for medical advice',
      ],
    },
    privacy: {
      zh: '敏感健康紀錄只儲存在你的裝置本機，絕不上傳雲端。',
      en: 'Sensitive health logs are stored strictly on your device—never uploaded.',
    },
    tech: ['Vue 3', 'TypeScript', 'Vite', 'PWA'],
    keywords: ['週期', '生理期', '月經', '體溫', '基礎體溫', '排卵', 'bbt', 'cycle', 'stm', '健康', '日曆'],
  },
  {
    id: 'date-calculator',
    name: { zh: '日期計算器', en: 'Date Calculator' },
    subtitle: { zh: '日期差、天數推算與結果圖卡匯出', en: 'Date Difference, Date Arithmetic & Shareable Cards' },
    category: 'life',
    url: 'https://date-calculator.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/date-calculator',
    icon: 'assets/tools/date-calculator.svg',
    accent: '#047857',
    platforms: ['web'],
    isWebApp: true,
    summary: {
      zh: '清楚呈現計算規則的日期差與日期推算工具，支援首尾計日、月底調整、8 國語言與結果圖卡下載。',
      en: 'Clear, transparent date difference and date offset calculator with inclusive counting, month-end rules, 8 languages, and PNG/JPG card export.',
    },
    description: {
      zh: '在瀏覽器本機即時計算兩日期相差天數、週數與曆法期間，或從基準日往前／往後加減天、週、月、年；清楚標示是否計入首尾兩日與月底調整規則，支援西元 0001–9999 年、8 種介面語言，並可複製文字或下載 1080×1080 PNG／JPG 結果圖卡。',
      en: 'Compute exact days, weeks, and calendar duration between two dates—or add and subtract days, weeks, months, or years from any base date. Shows counting and month-end rules explicitly across years 0001–9999, supports 8 languages, and exports 1080×1080 PNG/JPG result cards.',
    },
    highlights: {
      zh: [
        '整合「日期差」與「日期推算」，清楚呈現計算依據與首尾計日規則',
        '按月／年推算支援月底自動調整或不計算，涵蓋西元 0001–9999 年',
        '內建 8 種介面語言，可一鍵複製結果或下載 1080×1080 PNG／JPG 圖卡',
      ],
      en: [
        'Date difference & add/subtract date arithmetic with explicit counting rules',
        'Configurable month-end handling spanning years 0001–9999 via Temporal',
        '8 interface languages, one-click text copy & 1080×1080 PNG/JPG card download',
      ],
    },
    privacy: {
      zh: '所有日期皆在你的裝置本機即時計算，絕不上傳伺服器。',
      en: 'All dates are calculated locally on your device—nothing is uploaded.',
    },
    tech: ['React 19', 'TypeScript', 'Temporal API', 'Vite'],
    keywords: ['日期', '日期差', '天數', '倒數', '推算', '期限', '日曆', '加減日期', '月底', 'date', 'calculator', 'days', 'diff', 'calendar', 'duration', 'countdown'],
  },
  {
    id: 'landlord-billing-manager',
    name: { zh: '房東帳務管理工具', en: 'Landlord Billing Manager' },
    subtitle: { zh: '租金、抄表與水電分攤帳單', en: 'Rent, Utilities & Meter Billing' },
    category: 'life',
    url: 'https://rentbill.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/landlord-billing-manager',
    icon: 'assets/tools/landlord-billing-manager.png',
    accent: '#0D9488',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '多戶租金、水電費分攤、抄表紀錄、水電儲值與 LINE 帳單文字報表。',
      en: 'Multi-unit rent tracking, utility meter readings, prepaid balances, and LINE billing reports.',
    },
    description: {
      zh: '專為個人房東設計的多戶帳務工具，整合租金管理、抄表度數計算、公用與分戶水電分攤、儲值扣款、一鍵產出 LINE 催繳／對帳訊息，並支援 CSV 匯出備份。',
      en: 'Built for independent landlords to manage multi-room rent, electricity/water meter readings, shared utility splits, prepaid balances, ready-to-send LINE reports, and CSV backups.',
    },
    highlights: {
      zh: [
        '多戶獨立管理，自動計算每期抄表度數與水電費分攤',
        '支援儲值金餘額追蹤，並可快速複製 LINE 帳單文字',
        '提供完整 CSV 匯出備份，不需綁定雲端帳號',
      ],
      en: [
        'Multi-unit meter tracking with automatic utility cost splitting',
        'Prepaid utility tracking and one-click LINE bill message output',
        'Local storage with full CSV backup export',
      ],
    },
    privacy: {
      zh: '帳務與房客資料全部留在本機瀏覽器，可自行匯出備份。',
      en: 'Tenant and billing records stay locally in your browser with self-managed CSV backups.',
    },
    tech: ['Vanilla JS', 'PWA', 'CSV Backup'],
    keywords: ['房東', '租屋', '租金', '電費', '水費', '抄表', '帳單', 'line', '分攤', 'rent', 'billing', 'landlord'],
  },
  {
    id: 'Tarot',
    name: { zh: '問牌 Prompt', en: 'Tarot Prompt' },
    subtitle: { zh: '78 張偉特塔羅抽牌與 AI 解牌提示詞', en: '78-Card RWS Tarot & AI Prompt Studio' },
    category: 'life',
    url: 'https://tarot.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/tarot-prompt',
    icon: 'assets/tools/Tarot.png',
    accent: '#7C3AED',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '完整 78 張偉特塔羅抽牌、整理結構化 AI 解牌 Prompt，並支援自備 API 金鑰直接解牌。',
      en: 'Draw from the 78-card RWS deck, assemble structured AI prompts, or use your own API key.',
    },
    description: {
      zh: '收錄完整 78 張 1909 Rider–Waite–Smith 經典牌圖，依提問選擇牌陣抽牌後自動產生結構化解牌 Prompt；可複製到任何 AI 工具使用，也能透過 BYOK 自備 OpenAI、Gemini 或 Claude API 金鑰直接取得解讀。',
      en: 'Full 78-card 1909 Rider–Waite–Smith deck with curated spreads that craft structured reading prompts. Copy to any AI chat or plug in your own OpenAI, Gemini, or Claude API key.',
    },
    highlights: {
      zh: [
        '內建完整 78 張經典偉特塔羅正逆位與多種實用牌陣',
        '自動產生結構化 AI 解牌 Prompt，複製後即可貼到各大 AI 工具',
        '支援瀏覽器端自備 API 金鑰（BYOK），直接串接 OpenAI、Gemini 或 Claude',
      ],
      en: [
        'Complete 78-card Rider–Waite–Smith deck with upright/reversed draws',
        'Structured AI reading prompt builder ready to paste anywhere',
        'Optional BYOK integration with OpenAI, Google Gemini & Claude',
      ],
    },
    privacy: {
      zh: '無自建後端；BYOK 金鑰僅存於瀏覽器端，請自行評估使用情境。',
      en: 'Serverless front-end; BYOK keys stay in your browser—assess key security accordingly.',
    },
    tech: ['Vanilla JS', 'PWA', 'BYOK AI'],
    keywords: ['塔羅', '抽牌', '占卜', '牌陣', 'prompt', 'tarot', 'ai', 'gemini', 'openai', 'claude', '問牌'],
  },
  {
    id: 'what-to-eat',
    name: { zh: '今天吃什麼？', en: 'What to Eat?' },
    subtitle: { zh: '台灣外食抽籤與口袋餐廳紀錄', en: 'Taiwan Meal Picker & Restaurant Log' },
    category: 'life',
    url: 'https://eat.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/what-to-eat',
    icon: 'assets/tools/what-to-eat.png',
    accent: '#EA580C',
    platforms: ['web', 'pwa'],
    isWebApp: true,
    summary: {
      zh: '212 種台灣日常外食＋口袋名單抽籤，依時段、預算、健康燈號篩選並記錄飲食。',
      en: 'Pick meals from 212 Taiwanese dishes or saved spots by time, budget, health level & history.',
    },
    description: {
      zh: '解決午晚餐與宵夜選擇障礙！內建 212 種台灣日常外食清單，並可建立自己的口袋餐廳名單，依時段、預算、健康燈號、口味與料理類型篩選、自動排除近期吃過的項目，並串接地圖搜尋與飲食紀錄備份。',
      en: 'Beat meal indecision with 212 Taiwanese everyday dishes plus custom saved restaurants. Filter by mealtime, budget, health light, flavor, avoid recent repeats, search maps, and back up logs as JSON.',
    },
    highlights: {
      zh: [
        '內建 212 種台灣日常外食與自訂口袋餐廳名單',
        '支援時段、預算、健康燈號、口味篩選，並可排除近期重複選項',
        '結合定位、OpenStreetMap 與 Google 地圖查詢，附 JSON 備份',
      ],
      en: [
        '212 built-in Taiwanese dishes plus your own custom restaurant list',
        'Filter by time, budget, health light, flavor & recent-repeat avoidance',
        'Location, OpenStreetMap & Google Maps integration with JSON backup',
      ],
    },
    privacy: {
      zh: '所有餐廳清單與飲食紀錄存於本機 localStorage，無後端追蹤。',
      en: 'Saved spots and meal logs stay in localStorage—no backend, no tracking.',
    },
    tech: ['Vanilla JS', 'PWA', 'OpenStreetMap'],
    keywords: ['吃', '午餐', '晚餐', '宵夜', '餐廳', '外食', '抽籤', '隨機', '美食', 'eat', 'food', 'meal', 'lunch', 'dinner'],
  },

  // Browser Extensions / Non-Web Tools (瀏覽器擴充功能／非網頁工具)
  // Text & Reading (文字與閱讀)
  {
    id: 'TextView',
    name: { zh: 'TextView（字讀）', en: 'TextView' },
    subtitle: { zh: '網頁純淨閱讀模式 Chrome 擴充', en: 'Distraction-Free Web Reader Extension' },
    category: 'text',
    url: 'https://textview.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/TextView',
    icon: 'assets/tools/TextView.svg',
    accent: '#0F766E',
    platforms: ['extension'],
    isWebApp: false,
    summary: {
      zh: '將雜亂網頁擷取為乾淨閱讀版面，可細調字型、欄寬、行距與各網站專屬規則。',
      en: 'Extract clean article views from web pages with custom typography, width, spacing & per-site rules.',
    },
    description: {
      zh: 'Chrome Manifest V3 網頁閱讀模式擴充功能，自動擷取網頁內文並套用清爽閱讀版面；內建 Vue 設定頁，可建立排版範本、針對不同網域設定規則與備份偏好，官網也提供即時互動排版示範。',
      en: 'Chrome MV3 reader mode extension that extracts main article content into a serene layout, complete with Vue-powered presets, per-site rules, backups, and an interactive web demo.',
    },
    highlights: {
      zh: [
        '自動擷取文章內文，去除側欄與干擾元素，專心閱讀',
        '自由調整字型、文字大小、欄寬、行距與配色主題組合',
        '支援網站專屬規則與設定備份，官網提供即時互動示範',
      ],
      en: [
        'Smart content extraction removes clutter for focused reading',
        'Fine-grained font, size, line-height, width, and theme presets',
        'Per-domain rules, settings backup, and live demo on the site',
      ],
    },
    privacy: {
      zh: '文章解析與閱讀偏好完全在瀏覽器本機處理。',
      en: 'Article parsing and reader preferences stay completely local.',
    },
    tech: ['Chrome MV3', 'Vue 3', 'Reader Engine'],
    keywords: ['閱讀', '閱讀模式', '排版', '文章', '字讀', 'reader', 'textview', 'article', 'clean', '擴充'],
  },

  // Links & Browser (連結與瀏覽器)
  {
    id: 'bookmark-audit-studio',
    name: { zh: '書籤檢測分類工作室', en: 'Bookmark Audit Studio' },
    subtitle: { zh: '書籤檢測與分類擴充功能', en: 'Bookmark Auditing & Organization Extension' },
    category: 'browser',
    url: 'https://bookmark-audit.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/bookmark-audit-studio',
    icon: 'assets/tools/bookmark-audit-studio.svg',
    accent: '#4F6BF6',
    platforms: ['extension'],
    isWebApp: false,
    summary: {
      zh: '批次檢測書籤連結、擷取摘要並整理標籤與資料夾。',
      en: 'Check bookmark links in bulk, extract summaries, and organize tags and folders.',
    },
    description: {
      zh: '在 Chrome／Edge 工作台匯入、檢查與整理書籤，支援多種匯出格式及選用 AI 分類建議。',
      en: 'Import, audit, and organize bookmarks in Chrome or Edge, with multiple export formats and optional AI suggestions.',
    },
    highlights: {
      zh: ['批次檢測連結與擷取摘要', '整理標籤及瀏覽器資料夾', '匯出 CSV、JSON、Markdown 或書籤 HTML'],
      en: ['Bulk link checks and summaries', 'Tag and browser folder management', 'CSV, JSON, Markdown, and bookmark HTML exports'],
    },
    privacy: {
      zh: '工作台資料儲存在本機。檢測會連線至目標網站，選用 AI 時會將選取的書籤資料送給指定供應商。',
      en: 'Workspace data is stored locally. Link checks contact target sites, and optional AI sends selected bookmark data to the configured provider.',
    },
    tech: ['Chrome MV3', 'IndexedDB', 'Vue 3'],
    keywords: ['書籤', '失效連結', '標籤', 'bookmark', 'audit', 'dead links'],
  },
  {
    id: 'CookieManager',
    name: { zh: 'Cookie Manager', en: 'Cookie Manager' },
    subtitle: { zh: '網站 Cookie 檢視與匯出擴充', en: 'Browser Cookie Inspector & Exporter' },
    category: 'browser',
    url: 'https://cookie-manager.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/CookieManager',
    storeUrl: 'https://chromewebstore.google.com/detail/cookie-manager/cepibofjjkncodmjaekeonggofoalcjb',
    icon: 'assets/tools/CookieManager.png',
    accent: '#D97706',
    platforms: ['extension'],
    isWebApp: false,
    summary: {
      zh: '依網域搜尋、分類、刪除網站 Cookie，支援 JSON／Netscape／Header 匯出。',
      en: 'Search, group, delete, and export site cookies in JSON, Netscape, or Header format.',
    },
    description: {
      zh: '專為開發與除錯打造的 Chrome／Edge Cookie 管理擴充功能，可快速依網站搜尋、分類與批次清除 Cookie，並匯出多種常見開發格式。',
      en: 'Developer-friendly Chrome & Edge extension to inspect, categorize, delete, and export website cookies in JSON, Netscape, or HTTP Header formats.',
    },
    highlights: {
      zh: [
        '依網域快速搜尋、分類並批次刪除指定 Cookie',
        '支援 JSON、Netscape 與 HTTP Header 三種格式匯出',
        '產品網站提供完整功能說明與 Chrome 線上應用程式商店連結',
      ],
      en: [
        'Fast per-domain search, grouping, and batch cookie deletion',
        'Export in JSON, Netscape cookies.txt, or HTTP Header format',
        'Dedicated product site with full guide and Chrome Web Store link',
      ],
    },
    privacy: {
      zh: '所有 Cookie 讀寫僅限瀏覽器本機，不經任何遠端伺服器。',
      en: 'Cookie operations run strictly inside your browser with no remote sync.',
    },
    tech: ['Chrome MV3', 'Web Extension'],
    keywords: ['cookie', 'dev', 'debug', 'json', 'netscape', 'header', '瀏覽器', '除錯', '開發', '匯出'],
  },

  // Life & Finance (生活與財務)
  {
    id: 'TWD-RatePulse',
    name: { zh: 'TWD Rate Pulse', en: 'TWD Rate Pulse' },
    subtitle: { zh: '台幣匯率脈動・牌告換算與 5 年走勢', en: 'Taiwan Bank FX Rates & 5-Year Trends' },
    category: 'life',
    url: 'https://fxrate.stack-base.com/',
    repo: 'https://github.com/bruce-yang-422/TWD-RatePulse',
    icon: 'assets/tools/TWD-RatePulse.png',
    accent: '#2563EB',
    platforms: ['extension'],
    isWebApp: false,
    summary: {
      zh: '台灣銀行即時即期／現金牌告、多幣別換算、央行 5 年歷史走勢與換匯情境試算。',
      en: 'Real-time Bank of Taiwan FX quotes, multi-currency conversion, 5-year CBC trends & travel calculators.',
    },
    description: {
      zh: '以新台幣為核心設計的 Chrome 擴充功能，整合台灣銀行盤中牌告、中央銀行歷史走勢與參考匯率，提供多幣別秒速換算，以及分批存匯、出國領現、海外刷卡等實用情境試算。',
      en: 'TWD-centric Chrome extension combining Bank of Taiwan live quotes, Central Bank 5-year historical trends, multi-currency conversion, and travel/card/DCA exchange calculators.',
    },
    highlights: {
      zh: [
        '整合台灣銀行即時即期／現金買賣價與央行 5 年走勢圖',
        '支援分批換匯、出國領現與海外刷卡手續費情境試算',
        '內建 8 種介面語言，零廣告、免登入',
      ],
      en: [
        'Live Bank of Taiwan spot/cash quotes plus 5-year CBC trend charts',
        'Built-in travel cash, overseas card fee & DCA scenario calculators',
        '8 interface languages, zero ads, no login required',
      ],
    },
    privacy: {
      zh: '僅向公開匯率資料來源取得報價，不追蹤個人查詢紀錄。匯率僅供參考。',
      en: 'Fetches public FX feeds directly with zero tracking. Rates are for reference only.',
    },
    tech: ['Chrome MV3', 'Vue 3', 'TypeScript', 'Tailwind'],
    keywords: ['匯率', '台幣', '日幣', '日圓', '美金', '美元', '換匯', '台銀', '央行', '外幣', 'fx', 'rate', 'currency', 'twd', 'jpy', 'usd'],
  },
];

// Launchable web tools used by surfaces such as the Stack Base browser
// extension. Product pages for extension-only or desktop-only software are
// intentionally excluded even when they live on a stack-base.com subdomain.
export const WEB_TOOLS_CATALOG = TOOLS_CATALOG.filter(
  (tool) => tool.isWebApp === true || tool.platforms?.includes('web')
);
