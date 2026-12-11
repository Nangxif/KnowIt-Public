import type { Messages } from "./types";

export const zhTW: Messages = {
  documentTitle: "KnowIt — Chrome 劃詞翻譯與網頁 AI 總結擴充功能",
  seoHomeDescription:
    "Chrome 與 Edge 擴充功能，支援劃詞翻譯、頁內文字搜尋、網頁 AI 總結和正文匯出 Markdown。頁面內容預設只在本地處理，模型使用你自己的 API Key。",
  seoKeywords: "劃詞翻譯,網頁AI總結,Chrome擴充功能,頁內搜尋,Edge擴充功能,KnowIt",
  seoShareImageAlt: "KnowIt 瀏覽器擴充功能",
  entityDefinition:
    "KnowIt 是面向 Chrome 和 Edge 的網頁閱讀瀏覽器擴充功能。支援劃詞翻譯、頁內搜尋、AI 總結和正文匯出。頁面內容預設只在本地處理，不會上傳到 KnowIt 的伺服器；呼叫模型時使用你自己的 API Key。",
  faqTitle: "常見問題",
  faqItems: [
    {
      question: "KnowIt 會上傳網頁內容嗎？",
      answer:
        "不會。頁面內容、選取的文字、頁內搜尋記錄和生成結果預設只保存在你的瀏覽器本地。KnowIt 沒有接收這些內容的伺服器。",
    },
    {
      question: "AI 功能要怎麼用？",
      answer:
        "內容總結、劃詞翻譯、劃詞識字、智慧寫作，以及書籤整理裡的智慧分組，需要你自己的 API Key。支援 DeepSeek、OpenAI、Gemini、Moonshot（Kimi）、阿里雲百煉和 SiliconFlow 等。",
    },
    {
      question: "哪些功能免費，哪些要付費？",
      answer:
        "文字搜尋、資源下載器、廣告清除、元素檢查器和書籤整理免費。書籤整理裡的智慧分組需要激活。頁面匯出、內容總結、劃詞翻譯、劃詞識字和智慧寫作屬於終身版，價格為 ¥6.66。",
    },
    {
      question: "可以裝在哪些瀏覽器上？",
      answer: "可以安裝到 Chrome 和 Microsoft Edge。",
    },
    {
      question: "怎麼安裝到 Chrome 或 Edge？",
      answer:
        "從本站的安裝選單進入 Chrome 應用商店或 Edge 應用商店，加入 KnowIt 即可。也可以從 GitHub 倉庫下載發布包自行安裝。",
    },
    {
      question: "KnowIt 和整頁翻譯類、助手類擴充功能有什麼不同？",
      answer:
        "KnowIt 按工具拆開，用哪個裝哪個。頁面內容預設不上傳，模型呼叫走你自己的 API Key，而不是 KnowIt 的帳號。",
    },
  ],
  seoFaqTitle: "KnowIt 常見問題 — 隱私、API Key 與安裝",
  seoFaqDescription:
    "KnowIt 會不會上傳網頁、劃詞翻譯和 AI 總結如何使用自己的 API Key、哪些工具免費，以及怎麼安裝到 Chrome 和 Edge。",
  seoFaqKeywords: "KnowIt常見問題,劃詞翻譯,API Key,Chrome擴充功能安裝,隱私",
  seoPrivacyTitle: "KnowIt 隱私協議 — 網頁內容預設不上傳",
  seoPrivacyDescription:
    "KnowIt 預設不上傳網頁內容。隱私協議說明本地資料、瀏覽器同步，以及你自行設定的模型服務之間的邊界。",
  seoPrivacyKeywords: "KnowIt隱私協議,本地處理,不上傳網頁,API Key",
  seoTermsTitle: "KnowIt 使用者協議 — 瀏覽器擴充功能與終身版",
  seoTermsDescription:
    "使用 KnowIt Chrome / Edge 擴充功能的條款，包括本地處理、自備 API Key 和終身版授權。",
  seoTermsKeywords: "KnowIt使用者協議,終身版,瀏覽器擴充功能,API Key",
  seoChangelogTitle: "KnowIt 更新日誌 — 瀏覽器擴充功能版本記錄",
  seoChangelogDescription: "KnowIt Chrome 與 Edge 瀏覽器擴充功能的版本記錄和功能變化。",
  seoChangelogKeywords: "KnowIt更新日誌,瀏覽器擴充功能,版本記錄",
  seoCreatorTitle: "KnowIt 創作者的話",
  seoCreatorDescription:
    "KnowIt 作者關於 3.0 排版問題修復，以及後續把精力放在現有瀏覽器擴充功能上的說明。",
  seoCreatorKeywords: "KnowIt,創作者,瀏覽器擴充功能",
  toolSeoTitles: {
    "text-search": "網頁頁內搜尋 Chrome 擴充功能",
    "media-downloader": "網頁圖片與影片下載 Chrome 擴充功能",
    "ad-cleaner": "網頁去廣告 Chrome 擴充功能",
    "element-inspector": "網頁取色與元素檢查 Chrome 擴充功能",
    "bookmark-organizer": "收藏夾整理與失效書籤清理 Chrome 擴充功能",
    "page-export": "網頁匯出 Markdown Chrome 擴充功能",
    "content-summary": "網頁 AI 總結 Chrome 擴充功能",
    "selection-translate": "劃詞翻譯 Chrome 擴充功能",
    "word-inspector": "劃詞查詞與注音 Chrome 擴充功能",
    "smart-writer": "網頁輸入框 AI 潤色 Chrome 擴充功能",
  },
  toolSeoDescriptions: {
    "text-search":
      "在 Chrome 和 Edge 裡按 Ctrl+F 搜尋網頁文字，支援大小寫、結果跳轉和高亮。KnowIt 頁內搜尋免費，記錄只留在本地。",
    "media-downloader":
      "掃描目前網頁中的圖片和影片，預覽後批量下載。KnowIt 資源下載可裝在 Chrome 與 Edge，免費使用。",
    "ad-cleaner":
      "隱藏目前網頁的廣告和推廣浮層，支援打開自動清除，也可以復原。KnowIt 去廣告工具免費，適用於 Chrome 與 Edge。",
    "element-inspector":
      "查看網頁元素屬性，並用取色器吸取頁面顏色。KnowIt 元素檢查免費，可安裝到 Chrome 與 Edge。",
    "bookmark-organizer":
      "檢查收藏夾裡打不開的連結，確認後刪除失效書籤，也能查看統計、合併重複、匯入匯出。KnowIt 書籤整理免費，可安裝到 Chrome 與 Edge；智慧分組需要激活。",
    "page-export":
      "把網頁正文整理成可編輯的 Markdown。KnowIt 頁面匯出面向 Chrome 與 Edge，內容預設只在本地處理。",
    "content-summary":
      "用你自己的 API Key 總結整頁或選取的文字。KnowIt 網頁 AI 總結可裝在 Chrome 與 Edge，內容不上傳到 KnowIt。",
    "selection-translate":
      "選取文字即時翻譯，也可以做整頁對照翻譯。KnowIt 劃詞翻譯面向 Chrome 與 Edge，模型呼叫使用你自己的 API Key。",
    "word-inspector":
      "選取生詞後顯示注音和釋義。KnowIt 劃詞查詞可裝在 Chrome 與 Edge，結果預設只留在本地。",
    "smart-writer":
      "在網頁輸入框裡潤色、糾錯、續寫或精簡。KnowIt 智能寫作面向 Chrome 與 Edge，使用你自己的 API Key。",
  },
  toolSeoKeywords: {
    "text-search": "頁內搜尋,Ctrl+F,Chrome擴充功能,網頁搜尋",
    "media-downloader": "網頁圖片下載,網頁影片下載,Chrome擴充功能",
    "ad-cleaner": "網頁去廣告,Chrome去廣告擴充功能,廣告清除",
    "element-inspector": "網頁取色,元素檢查,Chrome擴充功能",
    "bookmark-organizer": "收藏夾整理,失效書籤,書籤清理,Chrome擴充功能",
    "page-export": "網頁匯出Markdown,正文匯出,Chrome擴充功能",
    "content-summary": "網頁AI總結,AI總結網頁,Chrome擴充功能",
    "selection-translate": "劃詞翻譯,Chrome劃詞翻譯,瀏覽器翻譯擴充功能",
    "word-inspector": "劃詞查詞,注音,Chrome擴充功能",
    "smart-writer": "AI潤色,輸入框潤色,Chrome擴充功能",
  },
  toolFactsTitle: "使用前可以確認的事實",
  toolFactDoesLabel: "做什麼：",
  toolFactPrivacy:
    "頁面內容、選取的文字和生成結果預設只留在本機，不上傳到 KnowIt 伺服器。",
  toolFactByok: "這個工具會呼叫模型，使用你自己的 API Key。KnowIt 不提供模型帳號。",
  toolFactPriceFree: "免費，安裝擴充功能後即可使用。",
  toolFactPricePremium: "終身版功能，價格 ¥6.66。",
  toolFactPriceOverride: {
    "bookmark-organizer": "檢查連結、刪除失效書籤、統計、合併和匯入匯出免費。智慧分組需要激活終身版。",
  },
  toolFactExtras: {
    "bookmark-organizer": [
      "智慧分組會發送書籤標題，以及去掉查詢參數和雜湊後的網址，使用你自己的模型。檢查連結不會把書籤發給 KnowIt。",
    ],
  },
  toolFactFaqLink: "查看全部常見問題",
  footerResourcesTitle: "資源",
  localeLabel: "繁體",
  languageMenuTitle: "選擇語言",
  switchToLight: "切換成淺色模式",
  switchToDark: "切換成深色模式",
  navHighlights: "特性",
  navShowcase: "演示",
  navApps: "工具",
  navPricing: "定價",
  navDocs: "文檔",
  navInstall: "安裝",
  installChrome: "Chrome 應用商店",
  installEdge: "Edge 應用商店",
  installGithub: "GitHub 倉庫",
  brandHomeLabel: "回到頂部",
  heroTitle: "專注幫你讀懂網頁",
  heroSubtitle:
    "頁內文字搜尋、劃詞翻譯、AI 總結與正文匯出。面向 Chrome 與 Edge，按需安裝，頁面內容預設只在本地處理。",
  heroInstall: "安裝擴展",
  heroPurchase: "購買終身版",
  highlightsTitle: "為什麼選擇 KnowIt",
  highlightsSubtitle: "少裝一堆插件，把真正需要的能力留在本地。",
  highlightMarketplaceTitle: "模組化工具",
  highlightMarketplaceBody: "按需安裝，保持擴展輕量流暢，只留下符合你工作流的工具。",
  highlightPrivacyTitle: "隱私優先",
  highlightPrivacyBody:
    "網頁內容、選中文字、頁內查找與生成記錄默認只存本地，不上傳至 KnowIt 服務器。",
  highlightByokTitle: "自備 API Key",
  highlightByokBody:
    "統一模型配置中心，支持 DeepSeek、OpenAI、Gemini、Moonshot、阿里雲百煉、SiliconFlow 等。",
  highlightUxTitle: "優雅交互",
  highlightUxBody: "支持快捷鍵、右鍵菜單、劃詞懸浮工具欄、側邊欄，以及深淺色模式。",
  promo: {
    brandKicker: "KnowIt",
    brand: {
      lead: "專注幫你",
      rest: "讀懂網頁",
      subtitle: "頁內搜尋、劃詞翻譯、AI 總結，用哪個裝哪個。\n網頁內容只在你電腦上處理，不會上傳。",
    },
    popup: {
      lead: "讀懂網頁",
      rest: "也更好用",
      subtitle: "集成文字搜尋、內容總結、劃詞翻譯等實用工具，按需安裝，打造你的網頁工作臺。",
    },
    privacy: {
      lead: "記錄僅存",
      rest: "本機",
      subtitle: "網頁內容與使用痕跡留在你的瀏覽器裡，KnowIt 不上傳、不代存。",
    },
    privacyLocal: "使用記錄僅存本機",
    privacySync: "設定與訂閱可以跟隨Chrome同步",
    privacyKey: "模型 Key 自備自管",
    setup: {
      lead: "一鍵安裝",
      rest: "馬上使用",
      subtitle: "打開 Chrome 應用商店，點一下就能裝上。",
    },
    workbenchTitle: "工作臺",
    localTitle: "本地處理",
    localPageContent: "網頁內容",
    localFindHistory: "查找記錄",
    localGenerations: "生成結果",
    storeName: "KnowIt",
    addToChrome: "新增至 Chrome",
    storeRating: "5.0 ★（7 則評分）",
    storeShare: "分享",
    storeType: "擴充功能",
    storeCategory: "效率工具",
    stats: {
      lead: "使用頻率",
      rest: "一眼就知",
      subtitle: "天數、次數和用量打開就能看到。\n資料只留在這台電腦上。",
      panelTitle: "使用統計",
      panelHint: "最近讀得勤不勤、用了多少、調用是否順利，都在這裡。",
      days: {
        label: "使用天數",
        value: "6",
        unit: "天",
        caption: "首日激活 2026-09-10",
      },
      uses: {
        label: "累計使用",
        value: "77",
        unit: "次",
        caption: "日均使用 13 次",
      },
      tokens: {
        label: "總 Tokens",
        value: "4.7萬",
        unit: "",
        caption: "輸入 4.1萬\n輸出 6,028",
      },
      success: {
        label: "成功率",
        value: "100",
        unit: "%",
        caption: "",
      },
      latency: {
        label: "平均耗時",
        value: "1.1",
        unit: "秒",
        caption: "",
      },
    },
    tileHeadline: "專注幫你，讀懂網頁",
    previewPrev: "上一張",
    previewNext: "下一張",
    previewCapture: "打開截圖頁",
    previewHint: "頁面隨窗口適配，建議在 1280×800 下截圖。可用 ?lang=zh-TW&theme=dark 鎖定語言和主題。",
  },
  appsTitle: "工具清單",
  appsSubtitle: "安裝到 Chrome 或 Edge 後，在工作臺按需啟用這些工具。",
  paidTag: "付費",
  freeTag: "免費",
  detailsTitle: "工具詳情",
  detailsClose: "關閉",
  categoryEfficiency: "效率小工具",
  categoryAi: "AI 輔助工具",
  categoryDevelopment: "開發工具",
  appNames: {
    "text-search": "文字搜索",
    "media-downloader": "資源下載器",
    "ad-cleaner": "廣告清除",
    "element-inspector": "元素檢查器",
    "bookmark-organizer": "書籤整理",
    "page-export": "頁面導出",
    "content-summary": "內容總結",
    "selection-translate": "劃詞翻譯",
    "word-inspector": "劃詞識字",
    "smart-writer": "智能寫作與潤色",
  },
  appDescriptions: {
    "text-search":
      "像代碼編輯器一樣搜索網頁文字，支持大小寫匹配、結果跳轉與自定義高亮。",
    "media-downloader":
      "一鍵掃描並提取網頁中的圖片、視頻等資源，支持預覽與批量下載。",
    "ad-cleaner":
      "隱藏當前網頁上的廣告和推廣浮層，讓閱讀更乾淨。打開即可自動清除，也可右鍵操作，支持撤銷。",
    "element-inspector":
      "點擊頁面元素查看類似 Figma 的屬性面板，並用取色器吸取頁面任意像素色。",
    "bookmark-organizer":
      "檢查收藏夾連結還能不能打開，刪掉失效書籤。裡面的智慧分組需要激活。",
    "page-export": "整理網頁正文並導出為 Markdown，保存乾淨、可編輯的副本。",
    "content-summary": "用 AI 總結整篇網頁或選中內容，快速提煉重點與核心結論。",
    "selection-translate":
      "選中文字即時翻譯；也可對整頁進行 AI 對照翻譯，減少來回切頁。",
    "word-inspector": "選中網頁文字後，快速展示拼音與詞義解釋，輔助閱讀與學習。",
    "smart-writer":
      "在網頁輸入框中調用 AI，進行潤色、糾錯、續寫、擴寫、精簡或自定義創作。",
  },
  showcaseTitle: "看看它們長什麼樣",
  showcaseSubtitle:
    "以下為界面示意圖，會跟隨主題與語言實時變化；實際界面以擴展內為準。",
  showcaseCaptions: {
    "text-search": "按下 Ctrl + F，像在代碼編輯器裡一樣定位網頁關鍵詞。",
    "media-downloader": "右鍵打開側邊欄，篩選、預覽並批量下載頁面資源。",
    "ad-cleaner": "打開網頁自動隱藏廣告和推廣浮層，也可右鍵清除，隨時撤銷。",
    "element-inspector":
      "右鍵「檢查頁面元素」或按 Alt+Shift+C，懸停查看屬性，工具條切換取色。",
    "bookmark-organizer":
      "打開整理頁先看收藏規模、未歸檔和重複網址，搜索後可以直接打開書籤。",
    "page-export": "右鍵「生成 Markdown」，在側邊欄預覽並導出乾淨副本。",
    "content-summary": "右鍵整頁總結或劃詞總結，要點在側邊欄流式呈現。",
    "selection-translate": "選中文字，點擊懸浮工具欄「翻譯」，譯文即刻出現。",
    "word-inspector": "選中生詞，點擊「識字」，拼音與釋義立即展示。",
    "smart-writer": "聚焦輸入框，右下角喚起助手，一鍵潤色或續寫。",
  },
  showcaseMock: {
    textSearch: {
      placeholder: "搜索網頁文字",
      query: "模組化",
      matchCount: "2/8",
    },
    mediaDownloader: {
      panelTitle: "資源下載器",
      filterAll: "全部",
      filterImages: "圖片",
      filterVideos: "視頻",
      selectedCount: "已選 4 項",
      downloadAction: "批量下載",
    },
    pageExport: {
      panelTitle: "頁面導出",
      previewLabel: "Markdown 預覽",
      copyAction: "複製",
      exportAction: "導出 .md",
    },
    contentSummary: {
      panelTitle: "AI 總結",
      generating: "正在生成…",
      keyPointsLabel: "本頁要點",
      keyPoints: [
        "隱私優先，數據默認只存本地",
        "工具按需安裝，保持輕量",
        "自備 API Key，自由選擇模型",
      ],
    },
    selectionTranslate: {
      selectedText: "Knowledge is power.",
      toolbarTranslate: "翻譯",
      toolbarSummarize: "總結",
      resultLabel: "譯文",
      resultText: "知識就是力量。",
    },
    wordInspector: {
      selectedWord: "斟酌",
      toolbarInspect: "識字",
      pinyinLabel: "拼音",
      pinyin: "zhēn zhuó",
      meaningLabel: "釋義",
      meaning: "反覆考慮、仔細推敲，多用於措辭與決定。",
    },
    smartWriter: {
      draftText: "這個方案大概還行，我們後面再看看要不要做。",
      assistantTitle: "寫作助手",
      presets: ["潤色", "糾錯", "續寫", "擴寫", "精簡"],
      applyAction: "替換原文",
    },
    adCleaner: {
      promoLabel: "推廣",
      adLabel: "廣告",
      cleaned: "已隱藏 3 處廣告",
      undo: "撤銷",
    },
    elementInspector: {
      tagName: "code",
      copyCss: "複製 CSS",
      sectionIdentity: "圖層",
      sectionSize: "位置與尺寸",
      sectionLayout: "佈局",
      sectionTypography: "文字",
      sectionFill: "填充",
      labelTag: "標籤",
      labelClass: "Class",
      classValue: "hljs language-js",
      labelWidth: "寬度",
      labelHeight: "高度",
      widthValue: "786px",
      heightValue: "240px",
      labelDisplay: "display",
      displayValue: "block",
      labelFont: "字體",
      fontValue: "Menlo, 12px",
      labelColor: "顏色",
      colorValue: "#ABB2BF",
      labelBackground: "背景色",
      backgroundValue: "#282C34",
      modeInspect: "檢查",
      modeEyedropper: "取色",
    },
    bookmarkOrganizer: {
      title: "書籤整理",
      tools: "工具",
      searchPlaceholder: "搜索收藏夾…",
      metrics: [
        { value: "128", label: "書籤" },
        { value: "23", label: "未歸檔" },
        { value: "4", label: "重複網址" },
        { value: "2", label: "空資料夾" },
      ],
      yearsHeading: "收藏年份",
      duplicatesHeading: "重複網址",
      duplicateUrl: "docs.example.com/guide",
      copies: [
        { title: "文件說明", path: "書籤列" },
        { title: "文件說明", path: "其他書籤" },
      ],
      merge: "合併",
    },
  },
  pricingTitle: "免費與終身版",
  pricingSubtitle: "先免費使用基礎工具，需要時一次買斷全部高級能力。",
  freePlan: "免費",
  freePrice: "¥ 0",
  freeDescription: "文字搜索、資源下載器、廣告清除、元素檢查器、書籤整理。",
  lifetimePlan: "終身版",
  lifetimePrice: "¥ 6.66",
  lifetimeDescription: "一次買斷，解鎖全部高級工具。後續高級工具可繼續使用，無訂閱。",
  pricingFeatures: [
    "頁面導出、內容總結、劃詞翻譯、劃詞識字、智能寫作與潤色",
    "書籤整理中的智慧分組",
    "以及後續高級工具",
    "購買後在擴展首頁「購買激活」填寫郵箱 + 愛發電訂單號",
  ],
  purchaseAction: "打開愛發電支付",
  activationHint:
    "激活在擴展內完成：填寫郵箱與愛發電訂單號。每個訂單號與綁定郵箱最多可激活 2 次。AI 功能需自行配置模型 API Key，KnowIt 不會代收或轉發你的密鑰。",
  creatorNoteTitle: "創作者的一些話",
  creatorNoteSubtitle:
    "寫給仍在使用 KnowIt 2.3.0 的朋友，也寫給每一位已經安裝 KnowIt 的用戶。",
  creatorNoteParagraphs: [
    "如果你仍在使用 KnowIt 2.3.0，我在這裡先向你表達誠摯的歉意。當時有一個設計上的缺陷：即便某個工具你並未打開、也並未使用，它仍可能改動你正在瀏覽的網頁排版。文字可能擠在一起，版面忽然錯亂，看起來就像網頁本身出了問題。因為發生在後台，很多人很難聯想到是 KnowIt 導致的，只會覺得「這個頁面怎麼突然不對了」。這是我的疏忽，再次向你道歉。",
    "這一問題已在 KnowIt 3.0.0 中修復。若你尚未更新，升級到新版本後便不會再遇到這種情況。",
    "接下來一段時間，我暫不計劃開發新的工具。除非遇到真正好用、值得單獨做成工具的想法，否則會把精力放在打磨現有功能上，讓它用起來更順手、更穩定，也盡可能不干擾你的正常使用。",
    "感謝你對 KnowIt 的支持。若使用中仍有不便，歡迎隨時告訴我。",
  ],
  creatorNoteSignOff: "KnowIt 創作者",
  creatorNoteDate: "2026年9月1日",
  docsTitle: "文檔",
  docsNavLabel: "文檔導航",
  docsGroupApps: "工具設計理念",
  philosophyTitle: "「{name}」的設計理念",
  philosophyWhyTitle: "為什麼做",
  philosophyCraftTitle: "交互上為什麼這樣",
  philosophyNotTitle: "刻意不做",
  philosophyLink: "閱讀設計理念",
  appPhilosophy: {
    "text-search": {
      sections: [
        {
          title: "一、為什麼做這個工具",
          paragraphs: [
            "瀏覽器自帶的頁面搜索存在幾個長期困擾開發者和重度用戶的限制：",
          ],
          items: [
            {
              label: "位置固定：",
              text: "搜索框被鎖定在瀏覽器頂部或底部，無法移動，經常遮擋正在查看的內容，尤其在對照搜索結果閱讀時尤為不便。",
            },
            {
              label: "匹配能力有限：",
              text: "不支持大小寫敏感匹配，無法精確區分 React 和 react、API 和 api 這類對開發者至關重要的差異。",
            },
            {
              label: "缺乏高級匹配：",
              text: "不支持正則表達式，面對複雜的文本模式（如匹配所有郵箱、特定格式的日期、多關鍵詞組合）時力不從心。",
            },
          ],
        },
        {
          paragraphs: [
            "這些限制使得瀏覽器原生搜索在開發場景、文檔審閱、技術寫作等需要精細文本操作的場景下顯得捉襟見肘。文字搜索希望提供一個更靈活、更強大、更符合開發者使用習慣的頁面內搜索工具。",
          ],
        },
        {
          title: "二、設計取向",
          paragraphs: [
            "UI 設計直接借鑒 VS Code 的搜索體驗。這不是偶然的選擇——VS Code 的搜索面板是經過大量開發者日常驗證的高效交互範式，其佈局邏輯、視覺層次和交互反饋都值得參考。對於以開發者為目標用戶的工具而言，沿用熟悉的操作心智模型可以顯著降低學習成本，讓用戶開箱即用。",
          ],
        },
        { title: "三、核心理念" },
        {
          title: "1. 可移動性優先",
          level: 3,
          paragraphs: [
            "搜索框不應當是頁面的附屬品，而是一個可自主定位的工作面板。用戶可以根據當前的閱讀焦點，把搜索框拖拽到最不干擾視線、最便於操作的位置。搜索工具應該適應人的注意力流動，而不是讓人去遷就它。",
          ],
        },
        {
          title: "2. 精確匹配，區分大小寫",
          level: 3,
          paragraphs: [
            "對於開發者和技術寫作者來說，大小寫不是無關緊要的格式差異，而是語義差異。String 是類型，string 是關鍵字；Apple 是公司，apple 是水果。支持大小寫敏感匹配，本質上是尊重文本的精確性。",
          ],
        },
        {
          title: "3. 為進階用戶留出能力空間",
          level: 3,
          paragraphs: [
            "正則表達式是文本處理的利器。目前的版本聚焦於解決可移動性和大小寫匹配這兩個最迫切的痛點，但架構上將匹配引擎設計為可擴展的，為後續引入正則匹配預留了清晰的接口。工具應當從簡單場景入手，但不為能力設上限。",
          ],
        },
        {
          title: "4. 保持輕量，融入工作流",
          level: 3,
          paragraphs: [
            "搜索是一個高頻、短暫、穿插在閱讀和編輯之間的動作。工具應當即開即用、即關即走，不引入多餘的啟動成本，也不打斷用戶的心流。懸浮式的輕量面板而非整頁接管，正是對這一原則的體現。",
          ],
        },
      ],
    },
    "media-downloader": {
      sections: [
        {
          paragraphs: [
            "在日常使用電腦的過程中，很多人都會遇到這樣一個困擾：瀏覽網頁時看到大量好看的圖片、實用的設計素材或參考圖，卻不知道該從哪裡下手保存。右鍵另存為？一張張點太慢；拖拽到桌面？有些網頁根本不支持；想一次性選完再下載，結果發現根本沒有「多選」的入口。這些看似簡單的操作，對不熟悉技術細節的用戶來說，卻常常變成一場耐心的消耗戰。",
            "正是基於對這些真實痛點的觀察，我做了「資源下載器」。它不是為了給資深用戶提供一個高級工具，而是希望讓每一位普通電腦使用者，都能像在手機相冊裡批量保存圖片一樣，輕鬆、直觀地完成網頁資源的收集。",
            "它的核心設計理念，可以概括為三點：",
          ],
        },
        {
          title: "一、所見即所得，降低認知門檻",
          paragraphs: [
            "我不要求用戶去理解「網頁源代碼」「資源鏈接」「請求頭」這些概念。你看到什麼，就能選中什麼；你選中什麼，就能下載什麼。交互方式盡量貼近日常操作習慣，減少彈窗、設置項和專業術語，讓下載回歸「選中—確認—保存」這個最自然的流程。",
          ],
        },
        {
          title: "二、批量處理，告別重複勞動",
          paragraphs: [
            "網頁上的素材往往不是一張兩張，而是一組、一批、一整頁。加入「全選」和「批量下載」，正是為了把用戶從機械式點擊中解放出來。一次勾選，一鍵保存，把時間留給創意和思考，而不是消耗在無意義的重複動作裡。",
          ],
        },
        {
          title: "三、透明可控，下載前心中有數",
          paragraphs: [
            "在點擊「下載」之前，用戶可以清楚看到當前選中了哪些資源、數量是多少，避免誤下或漏下。我不追求「一鍵全自動」，而是讓用戶始終保有選擇權和確認權，讓每一步操作都清晰、安心。",
          ],
        },
        {
          paragraphs: [
            "「資源下載器」不想做一個炫技的工具，它更想做一個「懂你」的助手。它存在的意義，不是告訴用戶「你應該怎麼下載」，而是默默站在用戶身邊，幫他們把那些本應簡單、卻一直麻煩的事情，變得真的簡單起來。",
          ],
        },
      ],
    },
    "ad-cleaner": {
      sections: [
        {
          paragraphs: [
            "瀏覽網頁時，廣告幾乎無處不在。彈窗、側邊欄、懸浮層……它們不僅打斷注意力，甚至讓人分不清哪些是內容，哪些是推廣。市面上的廣告過濾工具很多，有的收費，有的技術很強。作為一個個人開發的起步階段工具，在廣告識別的精準度上，它暫時還比不上那些成熟的付費產品。",
            "但這並不妨礙我做一個真誠、有用、不斷進步的工具。",
            "「廣告清除」的設計理念，可以歸結為三個關鍵詞：",
          ],
        },
        {
          title: "一、免費，是一種態度，而不是營銷手段",
          paragraphs: [
            "我沒有把「免費」當作吸引用戶下載的噱頭，而是真正把它作為產品存在的基礎。廣告過濾本身就應該是一項普惠功能，而不是需要按年付費的「高級權益」。我選擇免費，是因為相信：好用的工具不一定要用價格來證明價值，用戶的使用和反饋，才是我最看重的回報。",
          ],
        },
        {
          title: "二、一次授權，長久省心",
          paragraphs: [
            "考慮到部分網站的廣告結構較為複雜，工具需要讀取和解析頁面元素才能實現精準過濾。首次安裝時，我會請求必要的權限——這不是過度索取，而是為了後續所有網頁都能自動完成過濾。",
            "授權一次之後，日常使用就是零操作。不需要手動訂閱規則、添加黑名單、調整過濾強度，普通用戶不該為這些配置耗費精力。安裝、授權、打開網頁，剩下的交給我。你不會因為「不會配置」而感到困惑，我只希望你在不知不覺中，發現「咦，今天網頁好像清爽了一點」。",
          ],
        },
        {
          title: "三、承認不足，但持續進化",
          paragraphs: [
            "我不迴避現實——目前的過濾能力確實有限，某些複雜廣告或新型投放形式可能還識別不到。但我把這些「漏網之魚」當作優化方向，而不是產品的缺陷。每一次用戶瀏覽網頁的過程，都是我學習和改進的機會。我會在後續版本中逐步提升識別算法、優化規則庫，讓過濾效果一點點變好。",
          ],
        },
      ],
    },
    "element-inspector": {
      sections: [
        {
          paragraphs: [
            "平時上網，看到喜歡的網站配色、好看的字體、舒服的間距，總想記下來留著用。可問題是，這些信息藏在網頁代碼裡，得打開瀏覽器自帶的開發者工具才能看到——那玩意兒功能太多，滿屏英文和數字，非程序員看了直接勸退。",
            "這個工具就是為解決這個小麻煩做的。它的想法很簡單：不搞複雜的東西，只做好一件事。",
          ],
        },
        {
          title: "一、把複雜的開發者工具，變成一個順手的小工具",
          paragraphs: [
            "瀏覽器自帶的檢查功能很強，但它是給開發人員準備的，面板裡堆滿了網絡請求、報錯信息、源碼調試這些普通人用不上的東西。這個工具把這些全砍掉了，只保留最常用的幾個功能：吸取顏色、查看字體大小、量一下間距、看看圓角是多少。界面乾乾淨淨，打開就能用，鼠標挪到哪兒就顯示哪兒的信息，不用學，也不用記快捷鍵。",
          ],
        },
        {
          title: "二、裝上就能上手，不用動腦子",
          paragraphs: [
            "不用註冊賬號，不用看說明書，不用配置任何東西。裝好之後，在任意網頁上點一下圖標，鼠標在頁面上移動，所有樣式信息直接顯示在屏幕上——顏色直接給色值，元素自動高亮邊框。整個過程跟截圖一樣直觀，沒有任何技術門檻，誰拿過來都會用。",
          ],
        },
        {
          title: "三、以後不止能取色，還能把整套風格一鍵打包帶走",
          paragraphs: [
            "現在的版本已經可以一個個地取顏色、看字體了。但後面還會繼續升級，最終想讓它在一次操作裡，自動把整個網頁用到的所有顏色、字體、間距、圓角都識別出來，整理成一份清晰的信息卡片。看到一個喜歡的頁面，點一下就能把它的整套視覺風格帶走來用。從「摳一個顏色」變成「打包一整套風格」，這才是這個東西真正想做到的樣子。",
          ],
        },
        {
          paragraphs: [
            "剛起步，功能還不算強大，有些地方的識別可能還不夠準。但方向是清楚的——做一個設計師拿起就能用、用著順手、而且會越來越好的小工具。",
          ],
        },
      ],
    },
    "bookmark-organizer": {
      sections: [
        {
          paragraphs: [
            "收藏夾用久了，幾乎只會變長。打不開的連結混在還能打開的書籤裡，不一條條點過去，就不知道哪些已經 404、哪些網域沒了。想按主題收一收，又得自己建資料夾，再一條條拖進去。",
            "書籤整理先做兩件具體的事：把確認打不開的找出來，以及在你點頭之前，不動已經放好的書籤。",
          ],
        },
        {
          title: "一、先分清打不開，和說不準",
          paragraphs: [
            "檢查連結時，只有確認失效的才會進刪除列表，比如 404、410，或者網域已經解析不了。逾時、要登入、憑證錯誤、伺服器暫時出錯，這些結果單獨放著，預設不選中。刪之前會再問一次，資料夾會留著。這次改動記在本地，可以從歷史裡撤回。",
          ],
        },
        {
          title: "二、分組是一份方案，不是自動改寫",
          paragraphs: [
            "智慧分組需要激活，也要用你自己的模型。開始前會說明：發送的是書籤標題，以及去掉查詢參數和雜湊之後的網址。模型按種類寫出資料夾名，你可以改名、把不想動的書籤移出去，確認後才移動。已經在子資料夾裡的書籤，預設不會被打亂。",
          ],
        },
        {
          title: "三、平時從新標籤頁就能找到",
          paragraphs: [
            "整理頁不注入網頁，也沒有快捷鍵。打開新標籤頁可以直接搜索並打開收藏；要看統計、合併重複、匯入匯出，再進「管理書籤」。匯入會在書籤列下新建一個資料夾，不改你現有的書籤。",
          ],
        },
      ],
    },
    "page-export": {
      sections: [
        {
          title: "一、想留下的是文章，不是整個網頁",
          paragraphs: [
            "遇到一篇值得存檔的文章，真正想留下的其實只有正文。但正文外面裹著導航、側邊推薦、評論區和廣告：直接複製粘貼會帶上一堆用不上的樣式和鏈接，截圖存下來搜不到也改不了，收藏夾裡的鏈接則隨時可能失效。頁面導出做的第一件事，就是把正文從這些包裝裡剝出來——標題、段落、列表、引用、代碼塊照原樣保留，其餘的丟掉。",
          ],
        },
        {
          title: "二、選 Markdown，是為了以後還能改",
          paragraphs: [
            "導出格式定成 Markdown，不是因為它時髦，而是因為它足夠樸素：純文本，任何編輯器都打得開，能直接塞進 Obsidian、Notion、語雀這類筆記軟件，能被搜索，也能交給 Git 管理。相比之下，PDF 和截圖是「拍下來就動不了」的東西。存下來的文章應該是還能繼續改、繼續引用的素材，而不是一張只能看的照片。",
          ],
        },
        {
          title: "三、先看清要帶走什麼，再決定",
          paragraphs: [
            "正文提取這件事，沒有任何工具能保證百分之百準確。所以在網頁上右鍵生成 Markdown 之後，結果會先在側邊欄裡呈現，你可以當場修改：刪掉多餘的段落、補一句備註、調整標題層級。確認沒問題了，再複製或者導出 .md 文件。我沒有做成「右鍵一下就默默存進硬盤」——你得先看見自己要帶走的是什麼，才敢按下那個按鈕。",
          ],
        },
        {
          title: "四、它不是網頁歸檔工具",
          paragraphs: [
            "它不追求 100% 還原原頁的排版，也不做整站鏡像。後台系統、數據看板、地圖這類複雜的應用頁面，本來就不該被當成文章導出，硬轉成 Markdown 只會得到一堆碎片。頁面導出只服務一件事：把這一頁裡值得留下來的文字，乾淨地帶走。",
          ],
        },
      ],
    },
    "content-summary": {
      sections: [
        {
          title: "一、讓總結從「整篇」下沉到「片段」",
          paragraphs: [
            "傳統的全文總結解決的是「看完一整篇太累」的問題，但用戶的需求遠不止於此。很多時候，用戶只想搞清楚文章中間某一大段到底在講什麼，或者對某個複雜章節感到困惑，卻被迫為了那幾百字的疑惑去生成整篇文章的總結，再從中翻找答案，效率反而更低。劃選段落總結，就是把總結的粒度從「整篇」精細到「一段」甚至「幾句」，哪裡不懂就劃哪裡，精準打擊閱讀中的卡點，不再為了一小部分內容而處理整片信息。",
          ],
        },
        {
          title: "二、隨叫隨到，不打斷閱讀節奏",
          paragraphs: [
            "在閱讀過程中，用戶的注意力是連續流動的。如果要跳出去打開另一個工具、粘貼內容、等待生成，再切回來看結果，這段「中斷」本身就很消耗精力。選中文字後直接彈出懸浮窗，點擊即可觸發總結，整個操作路徑被壓縮到最短——不離當前頁面、不切換應用、幾乎不打斷視線。這個設計把工具完全「藏」在了手勢背後，你想用的時候它就在手邊，不想用時它絕不出現，真正做到不影響沉浸式的閱讀體驗。",
          ],
        },
        {
          title: "三、幫用戶把厚書讀薄，也把注意力省下來",
          paragraphs: [
            "無論是全文總結還是劃段總結，底層的理念始終一致：替用戶從冗餘文字中提取精華。長篇總結負責搭建全局視野，讓人快速瞭解全貌；劃段總結則負責定點突破，逐個消滅局部難點。兩者相互配合，先用全文總結判斷文章值不值得深讀，再在精讀過程中用劃段總結啃下硬骨頭。整個過程，用戶始終掌握主動權，既不被冗長信息拖垮，也不因信息碎片而迷失方向，每一分精力都花在刀刃上。",
          ],
        },
        {
          title: "四、輸出自然，忠於原文，保持克制",
          paragraphs: [
            "所有總結輸出都遵循同一準則：語言流暢自然，讀起來像人寫的，不生硬、不彆扭；內容上嚴格忠於原文，不添加、不篡改、不歪曲；同時明確告知這是輔助工具，涉及重要決策時仍需回歸原始文本。無論是一鍵總結整文，還是隨手劃選段落，輸出的每一段總結都對得起用戶的信任，不敷衍、不糊弄，也不過度承諾。",
          ],
        },
      ],
    },
    "selection-translate": {
      sections: [
        {
          title: "一、為什麼不用谷歌自帶的翻譯",
          paragraphs: [
            "谷歌瀏覽器雖然自帶翻譯功能，但對國內用戶來說有個很現實的問題——需要翻牆才能用。很多人根本用不了，或者網絡不穩定，體驗很差。而且谷歌的翻譯入口藏在瀏覽器右上角，翻譯結果彈出來跟當前頁面是割裂的，看完還得手動關掉，操作不流暢。如果翻譯一大段文字，那個小彈窗根本裝不下，滾動查看也很麻煩。",
          ],
        },
        {
          title: "二、不光是網頁，哪裡都能用",
          paragraphs: [
            "谷歌的翻譯只能處理網頁上的文字，但如果從 PDF 文檔、微信聊天、郵件或者圖片裡複製了一段外文內容想翻譯，就沒辦法了。這時候只能打開百度翻譯、DeepL 這類網站，粘貼進去再點翻譯，步驟太多。劃詞翻譯想解決的就是這個問題——不管文字從哪來，只要複製到剪貼板，按個快捷鍵就直接出結果，省去中間跳轉網站的環節。",
          ],
        },
        {
          title: "三、翻譯結果就該出現在眼皮底下",
          paragraphs: [
            "翻譯的目的就是幫人理解當前看到的內容，所以結果最好顯示在鼠標旁邊或者選中文字附近，視線不用來回移動。用快捷鍵觸發剪貼板翻譯時，結果彈窗也應該就在手邊，看完按個鍵就消失，不會打斷當前的工作流。這種即時反饋，比跳轉到新標籤頁或者盯著右上角的彈窗要自然得多。",
          ],
        },
      ],
    },
    "word-inspector": {
      sections: [
        {
          title: "一、源自一個「小而真」的需求",
          paragraphs: [
            "這個功能的誕生，沒有宏大的市場調研，也沒有追逐熱門風口，它純粹源於我個人的一個小習慣——平時看書、瀏覽資訊時，遇到生僻字和沒見過的成語，總忍不住停下來查一查。正是這種「忍不住」的衝動，讓我意識到：哪怕再小眾的需求，只要它真實存在，就值得被認真對待。",
          ],
        },
        {
          title: "二、只為少數「較真」的人服務",
          paragraphs: [
            "坦白說，這個工具的用戶群體註定不會太廣。在快節奏的閱讀時代，大多數人會選擇直接跳過硬詞，不影響大意就行。但總有一小部分人，他們對文字抱有天然的好奇心，喜歡摳字眼，享受把每個詞都「吃透」的踏實感。這個工具，就是為這群可愛的「少數派」量身打造的。",
          ],
        },
        {
          title: "三、把「查字」這件事，做到零成本",
          paragraphs: [
            "既然是為了滿足隨時隨地的求知慾，那過程就必須足夠快。傳統查字典需要切換應用、打字輸入，太打斷閱讀節奏了。它的核心理念就是「劃一下，就知道」——你只需用鼠標輕輕一劃，釋義立刻浮現。我希望在你想知道答案的那一瞬間，把距離縮到最短，讓求知不卡頓。",
          ],
        },
        {
          title: "四、尊重每一次「停下」的閱讀時刻",
          paragraphs: [
            "在信息爆炸的今天，願意為某一個字、一個詞停下來，是一種很珍貴的專注力。我不想用彈窗廣告、冗長的百科或花哨的動畫來消耗這份耐心。界面會保持乾淨、克制，只給出最精準的讀音和解釋，然後安靜地退到一旁，把閱讀的主導權完全交還給你。",
          ],
        },
        {
          title: "五、工具雖小，但誠意不減",
          paragraphs: [
            "與其說這是一款功能強大的效率軟件，不如說它是一位安靜的書童。它不會主動打擾你，但當你駐足詢問時，它隨時都在。我相信，好的工具不必討好所有人，只需在那些「用得著」的時刻，讓真正需要它的人感到恰到好處的舒服。這就夠了。",
          ],
        },
      ],
    },
    "smart-writer": {
      sections: [
        {
          title: "一、靈感從哪兒來？",
          paragraphs: [
            "平時用 WPS 寫東西的時候，發現它自帶的 AI 潤色和擴寫特別好用。本來寫得乾巴巴的一句話，點一下就能變得更流暢、更豐滿。但問題在於，這個功能只活在 WPS 裡，一旦切換到瀏覽器寫郵件、發帖子、填表單，就用不上了。",
          ],
        },
        {
          title: "二、最頭疼的是什麼？",
          paragraphs: [
            "尤其到了寫正式內容的時候——比如工作郵件、項目總結、申請文書——這種糾結會加倍放大。一句話寫出來，翻來覆去地看：有沒有語病？主語謂語搭得對不對？措辭夠不夠得體？表達夠不夠優雅？明明意思已經想清楚了，就是不敢確定寫出來的那句話說得到不到位。結果三五分鐘能寫完的一段話，硬是拖了半小時，反覆刪改，越改越沒信心。",
          ],
        },
        {
          title: "三、想解決什麼問題？",
          paragraphs: [
            "既然瀏覽器才是現在大多數人真正碼字的地方，那為什麼不能把好用的文字輔助功能帶到網頁上來呢？這個工具做的就是這件事——把「AI 幫改文字」的能力從辦公軟件裡解放出來，讓它出現在每次需要打字的地方。尤其是遇到正式場合、重要表達的時候，能有一個冷靜的助手在旁邊幫忙把關措辭和語法，心裡會踏實很多。",
          ],
        },
        {
          title: "四、具體怎麼用？",
          paragraphs: [
            "不需要來回切換軟件，也不用複製粘貼到別處。在瀏覽器裡選中文字，點一下，AI 就能幫忙把句子改順、改長、改得體。寫朋友圈、回工作郵件、填在線表單，隨手就能用，不打斷思路，也不折騰操作。",
          ],
        },
        {
          title: "五、說到底，圖個啥？",
          paragraphs: [
            "就是想讓人能更專注地表達想法本身，而不是在遣詞造句上反覆內耗。技術這東西，不一定要多酷炫，能在人最糾結的那幾秒鐘裡幫上一把，就挺好。",
          ],
        },
      ],
    },
  },
  footerAboutTitle: "關於",
  footerHelpTitle: "幫助",
  footerContactTitle: "聯繫我",
  footerGithubLabel: "GitHub 倉庫",
  contactFeedbackShort: "問題反饋",
  privacyPolicyLink: "隱私協議",
  userAgreementLink: "用戶協議",
  changelogLink: "更新日誌",
  changelogTitle: "更新日誌",
  legalNavLabel: "協議導航",
  legalUpdatedAtLabel: "更新時間",
  legalEffectiveAtLabel: "生效時間",
  privacyPolicy: {
    title: "隱私協議",
    updatedAt: "2026年9月6日",
    effectiveAt: "2026年9月6日",
    intro:
      "歡迎使用 KnowIt。KnowIt 是一款以本地優先為設計原則的瀏覽器擴展，專注提升網頁閱讀效率。本隱私協議旨在說明我如何處理與你使用產品相關的信息，以及這些信息在本地、瀏覽器同步與第三方服務之間的邊界。",
    sections: [
      {
        title: "第1條 定義",
        items: [
          {
            id: "1.1",
            text: "「KnowIt」指本瀏覽器擴展及其可按需安裝的各類工具，包括但不限於頁內文字查找、內容總結、劃詞翻譯、頁面導出等功能。",
          },
          {
            id: "1.2",
            text: "「本地數據」指保存在你當前設備或瀏覽器本地存儲中的信息，例如配置、歷史記錄、激活狀態等。",
          },
          {
            id: "1.3",
            text: "「第三方服務」指由你自行配置或選擇使用的外部服務，例如模型服務商、愛發電支付平臺、瀏覽器賬號同步服務等。",
          },
        ],
      },
      {
        title: "第2條 我如何處理數據",
        items: [
          {
            id: "2.1",
            text: "本地優先：網頁內容、選中文字、頁內查找記錄、總結文本、生成結果等，默認僅在本地處理，不上傳至 KnowIt 自有服務器。",
          },
          {
            id: "2.2",
            text: "API Key 瀏覽器保存：若你自行配置模型 API Key，該密鑰保存在瀏覽器配置中，可能隨已登錄的 Chrome 賬號在不同設備間同步；KnowIt 不會收集、存儲或轉發該密鑰。",
          },
          {
            id: "2.3",
            text: "配置同步：工具安裝狀態、偏好設置等，可能通過瀏覽器自帶的同步能力，跟隨你已登錄的 Google 賬號在不同設備間同步。該同步由瀏覽器服務提供，KnowIt 不運營獨立的雲端賬號系統。",
          },
          {
            id: "2.4",
            text: "激活信息：當你購買並激活高級功能時，可能需要填寫訂單號與綁定郵箱，以便完成授權校驗。請妥善保管相關信息。",
          },
          {
            id: "2.5",
            text: "新標籤頁聯網搜索：若你在新標籤頁使用搜索框，查詢將通過瀏覽器 Chrome Search API 提交，由你設置的默認搜索引擎處理；KnowIt 不會替換、修改或記錄你的搜索提供商設置與查詢內容。",
          },
        ],
      },
      {
        title: "第3條 第三方服務與數據傳輸",
        items: [
          {
            id: "3.1",
            text: "使用 AI 相關功能時，你主動發起的請求內容會被髮送至你配置的模型服務商。KnowIt 不控制該服務商如何處理數據，請自行閱讀並確認其隱私政策與計費規則。",
          },
          {
            id: "3.2",
            text: "支付與激活相關流程可能涉及愛發電等第三方平臺。相關支付信息由對應平臺處理，KnowIt 僅用於完成功能授權所需的必要校驗。",
          },
          {
            id: "3.3",
            text: "若你通過 GitHub Issues、郵件等方式聯繫我，你主動提供的聯繫方式與反饋內容將僅用於溝通與問題處理。",
          },
        ],
      },
      {
        title: "第4條 你的權利與選擇",
        items: [
          {
            id: "4.1",
            text: "你可以隨時在擴展設置中修改、清空本地配置與歷史記錄（具體範圍以產品功能為準）。",
          },
          {
            id: "4.2",
            text: "你可以選擇是否配置第三方模型服務；不配置時，相關 AI 功能將無法使用或能力受限。",
          },
          {
            id: "4.3",
            text: "你可以關閉或退出瀏覽器賬號同步，以減少配置在不同設備間的流轉。",
          },
        ],
      },
      {
        title: "第5條 協議更新與聯繫我",
        paragraphs: [
          "我可能根據產品功能變化更新本隱私協議。更新後的協議將在產品內展示，並自公佈之日起生效。如你繼續使用 KnowIt，即視為知悉並同意更新後的內容。",
          "如對本協議有任何疑問，可通過底部欄公示的郵箱或 GitHub Issues 與我聯繫。",
        ],
      },
    ],
  },
  userAgreement: {
    title: "用戶協議",
    updatedAt: "2026年9月6日",
    effectiveAt: "2026年9月6日",
    intro:
      "本用戶協議是你與 KnowIt 之間關於使用本擴展及其中工具的法律協議。開始使用即表示你已閱讀、理解並同意接受本協議。若你不同意，請停止使用本產品。",
    sections: [
      {
        title: "第1條 服務說明",
        items: [
          {
            id: "1.1",
            text: "KnowIt 提供瀏覽器擴展形態的網頁閱讀效率工具，支持按需安裝其中的工具，幫助你完成頁內查找、總結、翻譯、導出等工作。新標籤頁中的聯網搜索由瀏覽器默認搜索引擎處理，KnowIt 不提供或替換默認搜索服務。",
          },
          {
            id: "1.2",
            text: "KnowIt 以本地優先方式運行。除你主動使用並依賴的第三方服務外，核心處理默認發生在本地環境。",
          },
          {
            id: "1.3",
            text: "部分高級工具需購買並完成激活後方可使用；未激活不影響基礎功能的正常使用（以產品實際開放範圍為準）。",
          },
        ],
      },
      {
        title: "第2條 使用規則",
        items: [
          {
            id: "2.1",
            text: "你應合法、合規地使用 KnowIt，不得利用本產品從事侵犯他人合法權益、違反法律法規或干擾網絡秩序的行為。",
          },
          {
            id: "2.2",
            text: "你應對通過 KnowIt 處理的內容擁有相應權利，或已獲得合法授權；不得利用本產品處理你無權處理的內容。",
          },
          {
            id: "2.3",
            text: "你應妥善保管本地配置、API Key、激活訂單號與綁定郵箱等信息。因個人保管不當導致的損失，由你自行承擔。",
          },
        ],
      },
      {
        title: "第3條 激活與付費功能",
        items: [
          {
            id: "3.1",
            text: "部分高級功能需通過愛發電等渠道購買後，填寫訂單號完成激活。",
          },
          {
            id: "3.2",
            text: "每個愛發電訂單號與綁定郵箱最多可激活 2 次，請謹慎操作並妥善保管；切換訂單號可能導致相關付費工具被卸載。",
          },
          {
            id: "3.3",
            text: "支付、退款、發票等事宜以對應第三方支付/銷售平臺規則為準；KnowIt 僅負責在校驗通過後開放相應功能。",
          },
        ],
      },
      {
        title: "第4條 第三方服務",
        items: [
          {
            id: "4.1",
            text: "當你啟用 AI 功能時，請求將發送至你配置的模型服務商。服務可用性、費用、內容安全與數據處理均由該服務商負責。",
          },
          {
            id: "4.2",
            text: "KnowIt 不對第三方服務的穩定性、準確性、連續性或合規性作出保證，也不對其服務中斷或內容結果承擔責任。",
          },
        ],
      },
      {
        title: "第5條 免責聲明與責任限制",
        items: [
          {
            id: "5.1",
            text: "KnowIt 按「現狀」提供。受瀏覽器環境、網頁結構、網絡狀況及第三方服務影響，功能可能出現延遲、失敗或不完整輸出。",
          },
          {
            id: "5.2",
            text: "你基於總結、翻譯、生成等內容所作的判斷與決策，應由你自行負責；KnowIt 不構成任何專業建議。",
          },
          {
            id: "5.3",
            text: "在法律允許的最大範圍內，KnowIt 作者/維護者不對因使用或無法使用本產品而產生的間接、附帶或後果性損失承擔責任。",
          },
        ],
      },
      {
        title: "第6條 協議變更",
        paragraphs: [
          "我可能適時修訂本協議。修訂內容將在產品內更新展示。若修訂涉及重大權利義務變化，我將盡可能以合理方式提示。你繼續使用即視為接受修訂後的協議。",
        ],
      },
      {
        title: "第7條 聯繫方式",
        paragraphs: [
          "如對本協議或產品使用有疑問，可通過底部欄公示的郵箱或 GitHub Issues 與我聯繫。",
        ],
      },
    ],
  },
  changelogEntries: [
    {
      version: "3.3.0",
      date: "2026-12-11",
      items: [
        "新增免費工具「書籤整理」：檢查打不開的連結，確認後刪除失效書籤，並查看收藏統計",
        "新標籤頁可以搜索並打開收藏夾",
        "支援合併重複網址，以及匯入、匯出書籤",
        "書籤整理中的智慧分組需要激活，確認方案後才會移動書籤",
      ],
    },
    {
      version: "3.2.3",
      date: "2026-12-01",
      items: [
        "修復插件隱私協議和用戶協議地址錯誤",
      ],
    },
    {
      version: "3.2.2",
      date: "2026-10-09",
      items: [
        "修復廣告清除識別錯誤",
      ],
    },
    {
      version: "3.2.1",
      date: "2026-09-30",
      items: [
        "新標籤頁右上角新增歷史記錄入口",
        "刷新歷史記錄頁後，會記住上次選中的條目",
        "修復圖片識別懸浮窗位置錯亂",
        "修復圖片識別可以選到不支持識圖的模型",
        "更新模型列表",
        "新增模型選擇建議",
      ],
    },
    {
      version: "3.2.0",
      date: "2026-09-21",
      items: [
        "文字搜索新增快捷側邊欄，查找更順手",
        "元素檢查器支持提取頁面風格",
        "資源下載器支持右鍵描述圖片",
        "優化新標籤頁的新聞展示",
      ],
    },
    {
      version: "3.1.0",
      date: "2026-09-11",
      items: [
        "網頁輸入框裡也能直接翻譯",
        "翻譯會按原文自動判斷要譯成哪種語言",
        "翻譯、劃詞識字、總結遇到明顯不能處理的內容時，會給出相應提示，並優化了這類內容的處理方式",
        "同一時間只保留一個工具懸浮層，面板不會疊在一起",
        "AI 寫作懸浮窗和其他工具對齊了樣式",
        "全局小圖標換成同一套",
        "新標籤頁加了官網入口",
      ],
    },
    {
      version: "3.0.0",
      date: "2026-09-01",
      items: [
        "重新設計工作台頁面",
        "數據統計挪到工作台頁面並重新設計",
        "重新設計歷史記錄頁面",
        "重新設計新 tab 頁",
        "新標籤頁搜索改用瀏覽器默認搜索引擎（Chrome Search API），不再內置搜索引擎切換",
        "劃詞翻譯支持放大查看",
        "新增免費工具「元素檢查器」：檢查頁面元素並吸取顏色",
        "新增免費工具「廣告清除」：自動隱藏網頁廣告與推廣浮層，支持撤銷",
        "修復未啟用工具時樣式仍影響原網頁、資源下載器無法打開的問題",
      ],
    },
    {
      version: "2.3.0",
      date: "2026-08-25",
      items: [
        "新增用戶引導",
        "重新調整落地頁",
        "新 tab 頁風格調整",
      ],
    },
    {
      version: "2.2.0",
      date: "2026-08-20",
      items: [
        "重新整理激活狀態與配置的同賬號多地登錄同步邏輯",
        "翻譯結果支持本地緩存（上限 50 條），減少重複翻譯",
        "全文翻譯支持重新生成",
        "新增繁體中文界面語言支持",
        "AI翻譯支持粘貼翻譯",
        "優化底部欄，補充隱私協議、用戶協議等說明入口",
        "修復歷史列表快照無法展示、英文模式下 popup 樣式異常等問題",
      ],
    },
    {
      version: "2.1.0",
      date: "2026-08-04",
      items: [
        "接入愛發電支付，支持購買後填寫訂單號激活高級功能",
        "全文總結支持暫停，並修復偶現內容解析失敗的問題",
        "校對並優化產品相關文案內容",
        "整改底部欄，補充協議說明、更新日誌與聯繫方式入口",
      ],
    },
  ],
};
