import type { Messages } from "./types";

export const zhCN: Messages = {
  documentTitle: "KnowIt — Chrome 划词翻译与网页 AI 总结插件",
  seoHomeDescription:
    "Chrome 与 Edge 插件，支持划词翻译、页内文字查找、网页 AI 总结和正文导出 Markdown。页面内容默认只在本地处理，模型使用你自己的 API Key。",
  seoKeywords: "划词翻译,网页AI总结,Chrome插件,页内查找,Edge插件,浏览器扩展,KnowIt",
  seoShareImageAlt: "KnowIt 浏览器插件",
  entityDefinition:
    "KnowIt 是面向 Chrome 和 Edge 的网页阅读浏览器插件。支持划词翻译、页内查找、AI 总结和正文导出。页面内容默认只在本地处理，不会上传到 KnowIt 的服务器；调用模型时使用你自己的 API Key。",
  faqTitle: "常见问题",
  faqItems: [
    {
      question: "KnowIt 会上传网页内容吗？",
      answer:
        "不会。页面内容、选中文字、页内查找记录和生成结果默认只保存在你的浏览器本地。KnowIt 没有接收这些内容的服务器。",
    },
    {
      question: "AI 功能要怎么用？",
      answer:
        "内容总结、划词翻译、划词识字、智能写作，以及书签整理里的智能分组，需要你自己的 API Key。支持 DeepSeek、OpenAI、Gemini、Moonshot（Kimi）、阿里云百炼和 SiliconFlow 等。",
    },
    {
      question: "哪些功能免费，哪些要付费？",
      answer:
        "文字搜索、资源下载器、广告清除、元素检查器和书签整理免费。书签整理里的智能分组需要激活。页面导出、内容总结、划词翻译、划词识字和智能写作属于终身版，价格为 ¥6.66。",
    },
    {
      question: "可以装在哪些浏览器上？",
      answer: "可以安装到 Chrome 和 Microsoft Edge。",
    },
    {
      question: "怎么安装到 Chrome 或 Edge？",
      answer:
        "从本站的安装菜单进入 Chrome 应用商店或 Edge 应用商店，添加 KnowIt 即可。也可以从 GitHub 仓库下载发布包自行安装。",
    },
    {
      question: "KnowIt 和整页翻译类、助手类扩展有什么不同？",
      answer:
        "KnowIt 按工具拆开，用哪个装哪个。页面内容默认不上传，模型调用走你自己的 API Key，而不是 KnowIt 的账号。",
    },
  ],
  seoFaqTitle: "KnowIt 常见问题 — 隐私、API Key 与安装",
  seoFaqDescription:
    "KnowIt 会不会上传网页、划词翻译和 AI 总结如何使用自己的 API Key、哪些工具免费，以及怎么安装到 Chrome 和 Edge。",
  seoFaqKeywords: "KnowIt常见问题,划词翻译,API Key,Chrome插件安装,隐私",
  seoPrivacyTitle: "KnowIt 隐私协议 — 网页内容默认不上传",
  seoPrivacyDescription:
    "KnowIt 默认不上传网页内容。隐私协议说明本地数据、浏览器同步，以及你自行配置的模型服务之间的边界。",
  seoPrivacyKeywords: "KnowIt隐私协议,本地处理,不上传网页,API Key",
  seoTermsTitle: "KnowIt 用户协议 — 浏览器插件与终身版",
  seoTermsDescription:
    "使用 KnowIt Chrome / Edge 插件的条款，包括本地处理、自备 API Key 和终身版授权。",
  seoTermsKeywords: "KnowIt用户协议,终身版,浏览器插件,API Key",
  seoChangelogTitle: "KnowIt 更新日志 — 浏览器插件版本记录",
  seoChangelogDescription: "KnowIt Chrome 与 Edge 浏览器插件的版本记录和功能变化。",
  seoChangelogKeywords: "KnowIt更新日志,浏览器插件,版本记录",
  seoCreatorTitle: "KnowIt 创作者的话",
  seoCreatorDescription:
    "KnowIt 作者关于 3.0 排版问题修复，以及后续把精力放在现有浏览器插件上的说明。",
  seoCreatorKeywords: "KnowIt,创作者,浏览器插件",
  toolSeoTitles: {
    "text-search": "网页页内查找 Chrome 插件",
    "media-downloader": "网页图片与视频下载 Chrome 插件",
    "ad-cleaner": "网页去广告 Chrome 插件",
    "element-inspector": "网页取色与元素检查 Chrome 插件",
    "bookmark-organizer": "收藏夹整理与失效书签清理 Chrome 插件",
    "page-export": "网页导出 Markdown Chrome 插件",
    "content-summary": "网页 AI 总结 Chrome 插件",
    "selection-translate": "划词翻译 Chrome 插件",
    "word-inspector": "划词查词与拼音 Chrome 插件",
    "smart-writer": "网页输入框 AI 润色 Chrome 插件",
  },
  toolSeoDescriptions: {
    "text-search":
      "在 Chrome 和 Edge 里按 Ctrl+F 查找网页文字，支持大小写、结果跳转和高亮。KnowIt 页内查找免费，记录只留在本地。",
    "media-downloader":
      "扫描当前网页中的图片和视频，预览后批量下载。KnowIt 资源下载可装在 Chrome 与 Edge，免费使用。",
    "ad-cleaner":
      "隐藏当前网页的广告和推广浮层，支持打开自动清除，也可以撤销。KnowIt 去广告工具免费，适用于 Chrome 与 Edge。",
    "element-inspector":
      "查看网页元素属性，并用取色器吸取页面颜色。KnowIt 元素检查免费，可安装到 Chrome 与 Edge。",
    "bookmark-organizer":
      "检查收藏夹里打不开的链接，确认后删除失效书签，也能查看统计、合并重复、导入导出。KnowIt 书签整理免费，可安装到 Chrome 与 Edge；智能分组需要激活。",
    "page-export":
      "把网页正文整理成可编辑的 Markdown。KnowIt 页面导出面向 Chrome 与 Edge，内容默认只在本地处理。",
    "content-summary":
      "用你自己的 API Key 总结整页或选中文字。KnowIt 网页 AI 总结可装在 Chrome 与 Edge，内容不上传到 KnowIt。",
    "selection-translate":
      "选中文字即时翻译，也可以做整页对照翻译。KnowIt 划词翻译面向 Chrome 与 Edge，模型调用使用你自己的 API Key。",
    "word-inspector":
      "选中生词后显示拼音和释义。KnowIt 划词查词可装在 Chrome 与 Edge，结果默认只留在本地。",
    "smart-writer":
      "在网页输入框里润色、纠错、续写或精简。KnowIt 智能写作面向 Chrome 与 Edge，使用你自己的 API Key。",
  },
  toolSeoKeywords: {
    "text-search": "页内查找,Ctrl+F,Chrome插件,网页搜索",
    "media-downloader": "网页图片下载,网页视频下载,Chrome插件",
    "ad-cleaner": "网页去广告,Chrome去广告插件,广告清除",
    "element-inspector": "网页取色,元素检查,Chrome插件",
    "bookmark-organizer": "收藏夹整理,失效书签,书签清理,Chrome插件",
    "page-export": "网页导出Markdown,正文导出,Chrome插件",
    "content-summary": "网页AI总结,AI总结网页,Chrome插件",
    "selection-translate": "划词翻译,Chrome划词翻译,浏览器翻译插件",
    "word-inspector": "划词查词,拼音,Chrome插件",
    "smart-writer": "AI润色,输入框润色,Chrome插件",
  },
  toolFactsTitle: "使用前可以确认的事实",
  toolFactDoesLabel: "做什么：",
  toolFactPrivacy:
    "页面内容、选中文字和生成结果默认只留在本机，不上传到 KnowIt 服务器。",
  toolFactByok: "这个工具会调用模型，使用你自己的 API Key。KnowIt 不提供模型账号。",
  toolFactPriceFree: "免费，安装扩展后即可使用。",
  toolFactPricePremium: "终身版功能，价格 ¥6.66。",
  toolFactPriceOverride: {
    "bookmark-organizer": "检查链接、删除失效书签、统计、合并和导入导出免费。智能分组需要激活终身版。",
  },
  toolFactExtras: {
    "bookmark-organizer": [
      "智能分组会发送书签标题，以及去掉查询参数和哈希后的网址，使用你自己的模型。检查链接不会把书签发给 KnowIt。",
    ],
  },
  toolFactFaqLink: "查看全部常见问题",
  footerResourcesTitle: "资源",
  localeLabel: "简体",
  languageMenuTitle: "选择语言",
  switchToLight: "切换成浅色模式",
  switchToDark: "切换成深色模式",
  navHighlights: "特性",
  navShowcase: "演示",
  navApps: "工具",
  navPricing: "定价",
  navDocs: "文档",
  navInstall: "安装",
  installChrome: "Chrome 应用商店",
  installEdge: "Edge 应用商店",
  installGithub: "GitHub 仓库",
  brandHomeLabel: "回到顶部",
  heroTitle: "专注帮你读懂网页",
  heroSubtitle:
    "页内文字查找、划词翻译、AI 总结与正文导出。面向 Chrome 与 Edge，按需安装，页面内容默认只在本地处理。",
  heroInstall: "安装扩展",
  heroPurchase: "购买终身版",
  highlightsTitle: "为什么选择 KnowIt",
  highlightsSubtitle: "少装一堆插件，把真正需要的能力留在本地。",
  highlightMarketplaceTitle: "模块化工具",
  highlightMarketplaceBody: "按需安装，保持扩展轻量流畅，只留下符合你工作流的工具。",
  highlightPrivacyTitle: "隐私优先",
  highlightPrivacyBody:
    "网页内容、选中文字、页内查找与生成记录默认只存本地，不上传至 KnowIt 服务器。",
  highlightByokTitle: "自备 API Key",
  highlightByokBody:
    "统一模型配置中心，支持 DeepSeek、OpenAI、Gemini、Moonshot、阿里云百炼、SiliconFlow 等。",
  highlightUxTitle: "优雅交互",
  highlightUxBody: "支持快捷键、右键菜单、划词悬浮工具栏、侧边栏，以及深浅色模式。",
  promo: {
    brandKicker: "KnowIt",
    brand: {
      lead: "专注帮你",
      rest: "读懂网页",
      subtitle: "页内搜索、划词翻译、AI 总结，用哪个装哪个。\n网页内容只在你电脑上处理，不会上传。",
    },
    popup: {
      lead: "读懂网页",
      rest: "也更好用",
      subtitle: "集成文字搜索、内容总结、划词翻译等实用工具，按需安装，打造你的网页工作台。",
    },
    privacy: {
      lead: "记录仅存",
      rest: "本机",
      subtitle: "网页内容与使用痕迹留在你的浏览器里，KnowIt 不上传、不代存。",
    },
    privacyLocal: "使用记录仅存本机",
    privacySync: "配置与订阅可以跟随Chrome同步",
    privacyKey: "模型 Key 自备自管",
    setup: {
      lead: "一键安装",
      rest: "马上使用",
      subtitle: "打开 Chrome 应用商店，点一下就能装上。",
    },
    workbenchTitle: "工作台",
    localTitle: "本地处理",
    localPageContent: "网页内容",
    localFindHistory: "查找记录",
    localGenerations: "生成结果",
    storeName: "KnowIt",
    addToChrome: "添加至 Chrome",
    storeRating: "5.0 ★ (7 个评分)",
    storeShare: "分享",
    storeType: "扩展程序",
    storeCategory: "效率工具",
    stats: {
      lead: "使用频率",
      rest: "一眼就知",
      subtitle: "天数、次数和用量打开就能看到。\n数据只留在这台电脑上。",
      panelTitle: "使用统计",
      panelHint: "最近读得勤不勤、用了多少、调用是否顺利，都在这里。",
      days: {
        label: "使用天数",
        value: "6",
        unit: "天",
        caption: "首日激活 2026-09-10",
      },
      uses: {
        label: "累计使用",
        value: "77",
        unit: "次",
        caption: "日均使用 13 次",
      },
      tokens: {
        label: "总 Tokens",
        value: "4.7万",
        unit: "",
        caption: "输入 4.1万\n输出 6,028",
      },
      success: {
        label: "成功率",
        value: "100",
        unit: "%",
        caption: "",
      },
      latency: {
        label: "平均耗时",
        value: "1.1",
        unit: "秒",
        caption: "",
      },
    },
    tileHeadline: "专注帮你，读懂网页",
    previewPrev: "上一张",
    previewNext: "下一张",
    previewCapture: "打开截图页",
    previewHint: "页面随窗口适配，建议在 1280×800 下截图。可用 ?lang=zh-CN&theme=dark 锁定语言和主题。",
  },
  appsTitle: "工具清单",
  appsSubtitle: "安装到 Chrome 或 Edge 后，在工作台按需启用这些工具。",
  paidTag: "付费",
  freeTag: "免费",
  detailsTitle: "工具详情",
  detailsClose: "关闭",
  categoryEfficiency: "效率小工具",
  categoryAi: "AI 辅助工具",
  categoryDevelopment: "开发工具",
  appNames: {
    "text-search": "文字搜索",
    "media-downloader": "资源下载器",
    "ad-cleaner": "广告清除",
    "element-inspector": "元素检查器",
    "bookmark-organizer": "书签整理",
    "page-export": "页面导出",
    "content-summary": "内容总结",
    "selection-translate": "划词翻译",
    "word-inspector": "划词识字",
    "smart-writer": "智能写作与润色",
  },
  appDescriptions: {
    "text-search":
      "像代码编辑器一样搜索网页文字，支持大小写匹配、结果跳转与自定义高亮。",
    "media-downloader":
      "一键扫描并提取网页中的图片、视频等资源，支持预览与批量下载。",
    "ad-cleaner":
      "隐藏当前网页上的广告和推广浮层，让阅读更干净。打开即可自动清除，也可右键操作，支持撤销。",
    "element-inspector":
      "点击页面元素查看类似 Figma 的属性面板，并用取色器吸取页面任意像素色。",
    "bookmark-organizer":
      "检查收藏夹链接还能不能打开，删掉失效书签。里面的智能分组需要激活。",
    "page-export": "整理网页正文并导出为 Markdown，保存干净、可编辑的副本。",
    "content-summary": "用 AI 总结整篇网页或选中内容，快速提炼重点与核心结论。",
    "selection-translate":
      "选中文字即时翻译；也可对整页进行 AI 对照翻译，减少来回切页。",
    "word-inspector": "选中网页文字后，快速展示拼音与词义解释，辅助阅读与学习。",
    "smart-writer":
      "在网页输入框中调用 AI，进行润色、纠错、续写、扩写、精简或自定义创作。",
  },
  showcaseTitle: "看看它们长什么样",
  showcaseSubtitle:
    "以下为界面示意图，会跟随主题与语言实时变化；实际界面以扩展内为准。",
  showcaseCaptions: {
    "text-search": "按下 Ctrl + F，像在代码编辑器里一样定位网页关键词。",
    "media-downloader": "右键打开侧边栏，筛选、预览并批量下载页面资源。",
    "ad-cleaner": "打开网页自动隐藏广告和推广浮层，也可右键清除，随时撤销。",
    "element-inspector":
      "右键「检查页面元素」或按 Alt+Shift+C，悬停查看属性，工具条切换取色。",
    "bookmark-organizer":
      "打开整理页先看收藏规模、未归档和重复网址，搜索后可以直接打开书签。",
    "page-export": "右键「生成 Markdown」，在侧边栏预览并导出干净副本。",
    "content-summary": "右键整页总结或划词总结，要点在侧边栏流式呈现。",
    "selection-translate": "选中文字，点击悬浮工具栏「翻译」，译文即刻出现。",
    "word-inspector": "选中生词，点击「识字」，拼音与释义立即展示。",
    "smart-writer": "聚焦输入框，右下角唤起助手，一键润色或续写。",
  },
  showcaseMock: {
    textSearch: {
      placeholder: "搜索网页文字",
      query: "模块化",
      matchCount: "2/8",
    },
    mediaDownloader: {
      panelTitle: "资源下载器",
      filterAll: "全部",
      filterImages: "图片",
      filterVideos: "视频",
      selectedCount: "已选 4 项",
      downloadAction: "批量下载",
    },
    pageExport: {
      panelTitle: "页面导出",
      previewLabel: "Markdown 预览",
      copyAction: "复制",
      exportAction: "导出 .md",
    },
    contentSummary: {
      panelTitle: "AI 总结",
      generating: "正在生成…",
      keyPointsLabel: "本页要点",
      keyPoints: [
        "隐私优先，数据默认只存本地",
        "工具按需安装，保持轻量",
        "自备 API Key，自由选择模型",
      ],
    },
    selectionTranslate: {
      selectedText: "Knowledge is power.",
      toolbarTranslate: "翻译",
      toolbarSummarize: "总结",
      resultLabel: "译文",
      resultText: "知识就是力量。",
    },
    wordInspector: {
      selectedWord: "斟酌",
      toolbarInspect: "识字",
      pinyinLabel: "拼音",
      pinyin: "zhēn zhuó",
      meaningLabel: "释义",
      meaning: "反复考虑、仔细推敲，多用于措辞与决定。",
    },
    smartWriter: {
      draftText: "这个方案大概还行，我们后面再看看要不要做。",
      assistantTitle: "写作助手",
      presets: ["润色", "纠错", "续写", "扩写", "精简"],
      applyAction: "替换原文",
    },
    adCleaner: {
      promoLabel: "推广",
      adLabel: "广告",
      cleaned: "已隐藏 3 处广告",
      undo: "撤销",
    },
    elementInspector: {
      tagName: "code",
      copyCss: "复制 CSS",
      sectionIdentity: "图层",
      sectionSize: "位置与尺寸",
      sectionLayout: "布局",
      sectionTypography: "文字",
      sectionFill: "填充",
      labelTag: "标签",
      labelClass: "Class",
      classValue: "hljs language-js",
      labelWidth: "宽度",
      labelHeight: "高度",
      widthValue: "786px",
      heightValue: "240px",
      labelDisplay: "display",
      displayValue: "block",
      labelFont: "字体",
      fontValue: "Menlo, 12px",
      labelColor: "颜色",
      colorValue: "#ABB2BF",
      labelBackground: "背景色",
      backgroundValue: "#282C34",
      modeInspect: "检查",
      modeEyedropper: "取色",
    },
    bookmarkOrganizer: {
      title: "书签整理",
      tools: "工具",
      searchPlaceholder: "搜索收藏夹…",
      metrics: [
        { value: "128", label: "书签" },
        { value: "23", label: "未归档" },
        { value: "4", label: "重复网址" },
        { value: "2", label: "空文件夹" },
      ],
      yearsHeading: "收藏年份",
      duplicatesHeading: "重复网址",
      duplicateUrl: "docs.example.com/guide",
      copies: [
        { title: "文档说明", path: "书签栏" },
        { title: "文档说明", path: "其他书签" },
      ],
      merge: "合并",
    },
  },
  pricingTitle: "免费与终身版",
  pricingSubtitle: "先免费使用基础工具，需要时一次买断全部高级能力。",
  freePlan: "免费",
  freePrice: "¥ 0",
  freeDescription: "文字搜索、资源下载器、广告清除、元素检查器、书签整理。",
  lifetimePlan: "终身版",
  lifetimePrice: "¥ 6.66",
  lifetimeDescription: "一次买断，解锁全部高级工具。后续高级工具可继续使用，无订阅。",
  pricingFeatures: [
    "页面导出、内容总结、划词翻译、划词识字、智能写作与润色",
    "书签整理中的智能分组",
    "以及后续高级工具",
    "购买后在扩展首页「购买激活」填写邮箱 + 爱发电订单号",
  ],
  purchaseAction: "打开爱发电支付",
  activationHint:
    "激活在扩展内完成：填写邮箱与爱发电订单号。每个订单号与绑定邮箱最多可激活 2 次。AI 功能需自行配置模型 API Key，KnowIt 不会代收或转发你的密钥。",
  creatorNoteTitle: "创作者的一些话",
  creatorNoteSubtitle:
    "写给仍在使用 KnowIt 2.3.0 的朋友，也写给每一位已经安装 KnowIt 的用户。",
  creatorNoteParagraphs: [
    "如果你仍在使用 KnowIt 2.3.0，我在这里先向你表达诚挚的歉意。当时有一个设计上的缺陷：即便某个工具你并未打开、也并未使用，它仍可能改动你正在浏览的网页排版。文字可能挤在一起，版面忽然错乱，看起来就像网页本身出了问题。因为发生在后台，很多人很难联想到是 KnowIt 导致的，只会觉得「这个页面怎么突然不对了」。这是我的疏忽，再次向你道歉。",
    "这一问题已在 KnowIt 3.0.0 中修复。若你尚未更新，升级到新版本后便不会再遇到这种情况。",
    "接下来一段时间，我暂不计划开发新的工具。除非遇到真正好用、值得单独做成工具的想法，否则会把精力放在打磨现有功能上，让它用起来更顺手、更稳定，也尽可能不干扰你的正常使用。",
    "感谢你对 KnowIt 的支持。若使用中仍有不便，欢迎随时告诉我。",
  ],
  creatorNoteSignOff: "KnowIt 创作者",
  creatorNoteDate: "2026年9月1日",
  docsTitle: "文档",
  docsNavLabel: "文档导航",
  docsGroupApps: "工具设计理念",
  philosophyTitle: "「{name}」的设计理念",
  philosophyWhyTitle: "为什么做",
  philosophyCraftTitle: "交互上为什么这样",
  philosophyNotTitle: "刻意不做",
  philosophyLink: "阅读设计理念",
  appPhilosophy: {
    "text-search": {
      sections: [
        {
          title: "一、为什么做这个工具",
          paragraphs: [
            "浏览器自带的页面搜索存在几个长期困扰开发者和重度用户的限制：",
          ],
          items: [
            {
              label: "位置固定：",
              text: "搜索框被锁定在浏览器顶部或底部，无法移动，经常遮挡正在查看的内容，尤其在对照搜索结果阅读时尤为不便。",
            },
            {
              label: "匹配能力有限：",
              text: "不支持大小写敏感匹配，无法精确区分 React 和 react、API 和 api 这类对开发者至关重要的差异。",
            },
            {
              label: "缺乏高级匹配：",
              text: "不支持正则表达式，面对复杂的文本模式（如匹配所有邮箱、特定格式的日期、多关键词组合）时力不从心。",
            },
          ],
        },
        {
          paragraphs: [
            "这些限制使得浏览器原生搜索在开发场景、文档审阅、技术写作等需要精细文本操作的场景下显得捉襟见肘。文字搜索希望提供一个更灵活、更强大、更符合开发者使用习惯的页面内搜索工具。",
          ],
        },
        {
          title: "二、设计取向",
          paragraphs: [
            "UI 设计直接借鉴 VS Code 的搜索体验。这不是偶然的选择——VS Code 的搜索面板是经过大量开发者日常验证的高效交互范式，其布局逻辑、视觉层次和交互反馈都值得参考。对于以开发者为目标用户的工具而言，沿用熟悉的操作心智模型可以显著降低学习成本，让用户开箱即用。",
          ],
        },
        { title: "三、核心理念" },
        {
          title: "1. 可移动性优先",
          level: 3,
          paragraphs: [
            "搜索框不应当是页面的附属品，而是一个可自主定位的工作面板。用户可以根据当前的阅读焦点，把搜索框拖拽到最不干扰视线、最便于操作的位置。搜索工具应该适应人的注意力流动，而不是让人去迁就它。",
          ],
        },
        {
          title: "2. 精确匹配，区分大小写",
          level: 3,
          paragraphs: [
            "对于开发者和技术写作者来说，大小写不是无关紧要的格式差异，而是语义差异。String 是类型，string 是关键字；Apple 是公司，apple 是水果。支持大小写敏感匹配，本质上是尊重文本的精确性。",
          ],
        },
        {
          title: "3. 为进阶用户留出能力空间",
          level: 3,
          paragraphs: [
            "正则表达式是文本处理的利器。目前的版本聚焦于解决可移动性和大小写匹配这两个最迫切的痛点，但架构上将匹配引擎设计为可扩展的，为后续引入正则匹配预留了清晰的接口。工具应当从简单场景入手，但不为能力设上限。",
          ],
        },
        {
          title: "4. 保持轻量，融入工作流",
          level: 3,
          paragraphs: [
            "搜索是一个高频、短暂、穿插在阅读和编辑之间的动作。工具应当即开即用、即关即走，不引入多余的启动成本，也不打断用户的心流。悬浮式的轻量面板而非整页接管，正是对这一原则的体现。",
          ],
        },
      ],
    },
    "media-downloader": {
      sections: [
        {
          paragraphs: [
            "在日常使用电脑的过程中，很多人都会遇到这样一个困扰：浏览网页时看到大量好看的图片、实用的设计素材或参考图，却不知道该从哪里下手保存。右键另存为？一张张点太慢；拖拽到桌面？有些网页根本不支持；想一次性选完再下载，结果发现根本没有「多选」的入口。这些看似简单的操作，对不熟悉技术细节的用户来说，却常常变成一场耐心的消耗战。",
            "正是基于对这些真实痛点的观察，我做了「资源下载器」。它不是为了给资深用户提供一个高级工具，而是希望让每一位普通电脑使用者，都能像在手机相册里批量保存图片一样，轻松、直观地完成网页资源的收集。",
            "它的核心设计理念，可以概括为三点：",
          ],
        },
        {
          title: "一、所见即所得，降低认知门槛",
          paragraphs: [
            "我不要求用户去理解「网页源代码」「资源链接」「请求头」这些概念。你看到什么，就能选中什么；你选中什么，就能下载什么。交互方式尽量贴近日常操作习惯，减少弹窗、设置项和专业术语，让下载回归「选中—确认—保存」这个最自然的流程。",
          ],
        },
        {
          title: "二、批量处理，告别重复劳动",
          paragraphs: [
            "网页上的素材往往不是一张两张，而是一组、一批、一整页。加入「全选」和「批量下载」，正是为了把用户从机械式点击中解放出来。一次勾选，一键保存，把时间留给创意和思考，而不是消耗在无意义的重复动作里。",
          ],
        },
        {
          title: "三、透明可控，下载前心中有数",
          paragraphs: [
            "在点击「下载」之前，用户可以清楚看到当前选中了哪些资源、数量是多少，避免误下或漏下。我不追求「一键全自动」，而是让用户始终保有选择权和确认权，让每一步操作都清晰、安心。",
          ],
        },
        {
          paragraphs: [
            "「资源下载器」不想做一个炫技的工具，它更想做一个「懂你」的助手。它存在的意义，不是告诉用户「你应该怎么下载」，而是默默站在用户身边，帮他们把那些本应简单、却一直麻烦的事情，变得真的简单起来。",
          ],
        },
      ],
    },
    "ad-cleaner": {
      sections: [
        {
          paragraphs: [
            "浏览网页时，广告几乎无处不在。弹窗、侧边栏、悬浮层……它们不仅打断注意力，甚至让人分不清哪些是内容，哪些是推广。市面上的广告过滤工具很多，有的收费，有的技术很强。作为一个个人开发的起步阶段工具，在广告识别的精准度上，它暂时还比不上那些成熟的付费产品。",
            "但这并不妨碍我做一个真诚、有用、不断进步的工具。",
            "「广告清除」的设计理念，可以归结为三个关键词：",
          ],
        },
        {
          title: "一、免费，是一种态度，而不是营销手段",
          paragraphs: [
            "我没有把「免费」当作吸引用户下载的噱头，而是真正把它作为产品存在的基础。广告过滤本身就应该是一项普惠功能，而不是需要按年付费的「高级权益」。我选择免费，是因为相信：好用的工具不一定要用价格来证明价值，用户的使用和反馈，才是我最看重的回报。",
          ],
        },
        {
          title: "二、一次授权，长久省心",
          paragraphs: [
            "考虑到部分网站的广告结构较为复杂，工具需要读取和解析页面元素才能实现精准过滤。首次安装时，我会请求必要的权限——这不是过度索取，而是为了后续所有网页都能自动完成过滤。",
            "授权一次之后，日常使用就是零操作。不需要手动订阅规则、添加黑名单、调整过滤强度，普通用户不该为这些配置耗费精力。安装、授权、打开网页，剩下的交给我。你不会因为「不会配置」而感到困惑，我只希望你在不知不觉中，发现「咦，今天网页好像清爽了一点」。",
          ],
        },
        {
          title: "三、承认不足，但持续进化",
          paragraphs: [
            "我不回避现实——目前的过滤能力确实有限，某些复杂广告或新型投放形式可能还识别不到。但我把这些「漏网之鱼」当作优化方向，而不是产品的缺陷。每一次用户浏览网页的过程，都是我学习和改进的机会。我会在后续版本中逐步提升识别算法、优化规则库，让过滤效果一点点变好。",
          ],
        },
      ],
    },
    "element-inspector": {
      sections: [
        {
          paragraphs: [
            "平时上网，看到喜欢的网站配色、好看的字体、舒服的间距，总想记下来留着用。可问题是，这些信息藏在网页代码里，得打开浏览器自带的开发者工具才能看到——那玩意儿功能太多，满屏英文和数字，非程序员看了直接劝退。",
            "这个工具就是为解决这个小麻烦做的。它的想法很简单：不搞复杂的东西，只做好一件事。",
          ],
        },
        {
          title: "一、把复杂的开发者工具，变成一个顺手的小工具",
          paragraphs: [
            "浏览器自带的检查功能很强，但它是给开发人员准备的，面板里堆满了网络请求、报错信息、源码调试这些普通人用不上的东西。这个工具把这些全砍掉了，只保留最常用的几个功能：吸取颜色、查看字体大小、量一下间距、看看圆角是多少。界面干干净净，打开就能用，鼠标挪到哪儿就显示哪儿的信息，不用学，也不用记快捷键。",
          ],
        },
        {
          title: "二、装上就能上手，不用动脑子",
          paragraphs: [
            "不用注册账号，不用看说明书，不用配置任何东西。装好之后，在任意网页上点一下图标，鼠标在页面上移动，所有样式信息直接显示在屏幕上——颜色直接给色值，元素自动高亮边框。整个过程跟截图一样直观，没有任何技术门槛，谁拿过来都会用。",
          ],
        },
        {
          title: "三、以后不止能取色，还能把整套风格一键打包带走",
          paragraphs: [
            "现在的版本已经可以一个个地取颜色、看字体了。但后面还会继续升级，最终想让它在一次操作里，自动把整个网页用到的所有颜色、字体、间距、圆角都识别出来，整理成一份清晰的信息卡片。看到一个喜欢的页面，点一下就能把它的整套视觉风格带走来用。从「抠一个颜色」变成「打包一整套风格」，这才是这个东西真正想做到的样子。",
          ],
        },
        {
          paragraphs: [
            "刚起步，功能还不算强大，有些地方的识别可能还不够准。但方向是清楚的——做一个设计师拿起就能用、用着顺手、而且会越来越好的小工具。",
          ],
        },
      ],
    },
    "bookmark-organizer": {
      sections: [
        {
          paragraphs: [
            "收藏夹用久了，几乎只会变长。打不开的链接混在还能打开的书签里，不一条条点过去，就不知道哪些已经 404、哪些域名没了。想按主题收一收，又得自己建文件夹，再一条条拖进去。",
            "书签整理先做两件具体的事：把确认打不开的找出来，以及在你点头之前，不动已经放好的书签。",
          ],
        },
        {
          title: "一、先分清打不开，和说不准",
          paragraphs: [
            "检查链接时，只有确认失效的才会进删除列表，比如 404、410，或者域名已经解析不了。超时、要登录、证书错误、服务器暂时出错，这些结果单独放着，默认不选中。删之前会再问一次，文件夹会留着。这次改动记在本地，可以从历史里撤回。",
          ],
        },
        {
          title: "二、分组是一份方案，不是自动改写",
          paragraphs: [
            "智能分组需要激活，也要用你自己的模型。开始前会说明：发送的是书签标题，以及去掉查询参数和哈希之后的网址。模型按种类写出文件夹名，你可以改名、把不想动的书签移出去，确认后才移动。已经在子文件夹里的书签，默认不会被打乱。",
          ],
        },
        {
          title: "三、平时从新标签页就能找到",
          paragraphs: [
            "整理页不注入网页，也没有快捷键。打开新标签页可以直接搜索并打开收藏；要看统计、合并重复、导入导出，再进「管理书签」。导入会在书签栏下新建一个文件夹，不改你现有的书签。",
          ],
        },
      ],
    },
    "page-export": {
      sections: [
        {
          title: "一、想留下的是文章，不是整个网页",
          paragraphs: [
            "遇到一篇值得存档的文章，真正想留下的其实只有正文。但正文外面裹着导航、侧边推荐、评论区和广告：直接复制粘贴会带上一堆用不上的样式和链接，截图存下来搜不到也改不了，收藏夹里的链接则随时可能失效。页面导出做的第一件事，就是把正文从这些包装里剥出来——标题、段落、列表、引用、代码块照原样保留，其余的丢掉。",
          ],
        },
        {
          title: "二、选 Markdown，是为了以后还能改",
          paragraphs: [
            "导出格式定成 Markdown，不是因为它时髦，而是因为它足够朴素：纯文本，任何编辑器都打得开，能直接塞进 Obsidian、Notion、语雀这类笔记软件，能被搜索，也能交给 Git 管理。相比之下，PDF 和截图是「拍下来就动不了」的东西。存下来的文章应该是还能继续改、继续引用的素材，而不是一张只能看的照片。",
          ],
        },
        {
          title: "三、先看清要带走什么，再决定",
          paragraphs: [
            "正文提取这件事，没有任何工具能保证百分之百准确。所以在网页上右键生成 Markdown 之后，结果会先在侧边栏里呈现，你可以当场修改：删掉多余的段落、补一句备注、调整标题层级。确认没问题了，再复制或者导出 .md 文件。我没有做成「右键一下就默默存进硬盘」——你得先看见自己要带走的是什么，才敢按下那个按钮。",
          ],
        },
        {
          title: "四、它不是网页归档工具",
          paragraphs: [
            "它不追求 100% 还原原页的排版，也不做整站镜像。后台系统、数据看板、地图这类复杂的应用页面，本来就不该被当成文章导出，硬转成 Markdown 只会得到一堆碎片。页面导出只服务一件事：把这一页里值得留下来的文字，干净地带走。",
          ],
        },
      ],
    },
    "content-summary": {
      sections: [
        {
          title: "一、让总结从「整篇」下沉到「片段」",
          paragraphs: [
            "传统的全文总结解决的是「看完一整篇太累」的问题，但用户的需求远不止于此。很多时候，用户只想搞清楚文章中间某一大段到底在讲什么，或者对某个复杂章节感到困惑，却被迫为了那几百字的疑惑去生成整篇文章的总结，再从中翻找答案，效率反而更低。划选段落总结，就是把总结的粒度从「整篇」精细到「一段」甚至「几句」，哪里不懂就划哪里，精准打击阅读中的卡点，不再为了一小部分内容而处理整片信息。",
          ],
        },
        {
          title: "二、随叫随到，不打断阅读节奏",
          paragraphs: [
            "在阅读过程中，用户的注意力是连续流动的。如果要跳出去打开另一个工具、粘贴内容、等待生成，再切回来看结果，这段「中断」本身就很消耗精力。选中文字后直接弹出悬浮窗，点击即可触发总结，整个操作路径被压缩到最短——不离当前页面、不切换应用、几乎不打断视线。这个设计把工具完全「藏」在了手势背后，你想用的时候它就在手边，不想用时它绝不出现，真正做到不影响沉浸式的阅读体验。",
          ],
        },
        {
          title: "三、帮用户把厚书读薄，也把注意力省下来",
          paragraphs: [
            "无论是全文总结还是划段总结，底层的理念始终一致：替用户从冗余文字中提取精华。长篇总结负责搭建全局视野，让人快速了解全貌；划段总结则负责定点突破，逐个消灭局部难点。两者相互配合，先用全文总结判断文章值不值得深读，再在精读过程中用划段总结啃下硬骨头。整个过程，用户始终掌握主动权，既不被冗长信息拖垮，也不因信息碎片而迷失方向，每一分精力都花在刀刃上。",
          ],
        },
        {
          title: "四、输出自然，忠于原文，保持克制",
          paragraphs: [
            "所有总结输出都遵循同一准则：语言流畅自然，读起来像人写的，不生硬、不别扭；内容上严格忠于原文，不添加、不篡改、不歪曲；同时明确告知这是辅助工具，涉及重要决策时仍需回归原始文本。无论是一键总结整文，还是随手划选段落，输出的每一段总结都对得起用户的信任，不敷衍、不糊弄，也不过度承诺。",
          ],
        },
      ],
    },
    "selection-translate": {
      sections: [
        {
          title: "一、为什么不用谷歌自带的翻译",
          paragraphs: [
            "谷歌浏览器虽然自带翻译功能，但对国内用户来说有个很现实的问题——需要翻墙才能用。很多人根本用不了，或者网络不稳定，体验很差。而且谷歌的翻译入口藏在浏览器右上角，翻译结果弹出来跟当前页面是割裂的，看完还得手动关掉，操作不流畅。如果翻译一大段文字，那个小弹窗根本装不下，滚动查看也很麻烦。",
          ],
        },
        {
          title: "二、不光是网页，哪里都能用",
          paragraphs: [
            "谷歌的翻译只能处理网页上的文字，但如果从 PDF 文档、微信聊天、邮件或者图片里复制了一段外文内容想翻译，就没办法了。这时候只能打开百度翻译、DeepL 这类网站，粘贴进去再点翻译，步骤太多。划词翻译想解决的就是这个问题——不管文字从哪来，只要复制到剪贴板，按个快捷键就直接出结果，省去中间跳转网站的环节。",
          ],
        },
        {
          title: "三、翻译结果就该出现在眼皮底下",
          paragraphs: [
            "翻译的目的就是帮人理解当前看到的内容，所以结果最好显示在鼠标旁边或者选中文字附近，视线不用来回移动。用快捷键触发剪贴板翻译时，结果弹窗也应该就在手边，看完按个键就消失，不会打断当前的工作流。这种即时反馈，比跳转到新标签页或者盯着右上角的弹窗要自然得多。",
          ],
        },
      ],
    },
    "word-inspector": {
      sections: [
        {
          title: "一、源自一个「小而真」的需求",
          paragraphs: [
            "这个功能的诞生，没有宏大的市场调研，也没有追逐热门风口，它纯粹源于我个人的一个小习惯——平时看书、浏览资讯时，遇到生僻字和没见过的成语，总忍不住停下来查一查。正是这种「忍不住」的冲动，让我意识到：哪怕再小众的需求，只要它真实存在，就值得被认真对待。",
          ],
        },
        {
          title: "二、只为少数「较真」的人服务",
          paragraphs: [
            "坦白说，这个工具的用户群体注定不会太广。在快节奏的阅读时代，大多数人会选择直接跳过硬词，不影响大意就行。但总有一小部分人，他们对文字抱有天然的好奇心，喜欢抠字眼，享受把每个词都「吃透」的踏实感。这个工具，就是为这群可爱的「少数派」量身打造的。",
          ],
        },
        {
          title: "三、把「查字」这件事，做到零成本",
          paragraphs: [
            "既然是为了满足随时随地的求知欲，那过程就必须足够快。传统查字典需要切换应用、打字输入，太打断阅读节奏了。它的核心理念就是「划一下，就知道」——你只需用鼠标轻轻一划，释义立刻浮现。我希望在你想知道答案的那一瞬间，把距离缩到最短，让求知不卡顿。",
          ],
        },
        {
          title: "四、尊重每一次「停下」的阅读时刻",
          paragraphs: [
            "在信息爆炸的今天，愿意为某一个字、一个词停下来，是一种很珍贵的专注力。我不想用弹窗广告、冗长的百科或花哨的动画来消耗这份耐心。界面会保持干净、克制，只给出最精准的读音和解释，然后安静地退到一旁，把阅读的主导权完全交还给你。",
          ],
        },
        {
          title: "五、工具虽小，但诚意不减",
          paragraphs: [
            "与其说这是一款功能强大的效率软件，不如说它是一位安静的书童。它不会主动打扰你，但当你驻足询问时，它随时都在。我相信，好的工具不必讨好所有人，只需在那些「用得着」的时刻，让真正需要它的人感到恰到好处的舒服。这就够了。",
          ],
        },
      ],
    },
    "smart-writer": {
      sections: [
        {
          title: "一、灵感从哪儿来？",
          paragraphs: [
            "平时用 WPS 写东西的时候，发现它自带的 AI 润色和扩写特别好用。本来写得干巴巴的一句话，点一下就能变得更流畅、更丰满。但问题在于，这个功能只活在 WPS 里，一旦切换到浏览器写邮件、发帖子、填表单，就用不上了。",
          ],
        },
        {
          title: "二、最头疼的是什么？",
          paragraphs: [
            "尤其到了写正式内容的时候——比如工作邮件、项目总结、申请文书——这种纠结会加倍放大。一句话写出来，翻来覆去地看：有没有语病？主语谓语搭得对不对？措辞够不够得体？表达够不够优雅？明明意思已经想清楚了，就是不敢确定写出来的那句话说得到不到位。结果三五分钟能写完的一段话，硬是拖了半小时，反复删改，越改越没信心。",
          ],
        },
        {
          title: "三、想解决什么问题？",
          paragraphs: [
            "既然浏览器才是现在大多数人真正码字的地方，那为什么不能把好用的文字辅助功能带到网页上来呢？这个工具做的就是这件事——把「AI 帮改文字」的能力从办公软件里解放出来，让它出现在每次需要打字的地方。尤其是遇到正式场合、重要表达的时候，能有一个冷静的助手在旁边帮忙把关措辞和语法，心里会踏实很多。",
          ],
        },
        {
          title: "四、具体怎么用？",
          paragraphs: [
            "不需要来回切换软件，也不用复制粘贴到别处。在浏览器里选中文字，点一下，AI 就能帮忙把句子改顺、改长、改得体。写朋友圈、回工作邮件、填在线表单，随手就能用，不打断思路，也不折腾操作。",
          ],
        },
        {
          title: "五、说到底，图个啥？",
          paragraphs: [
            "就是想让人能更专注地表达想法本身，而不是在遣词造句上反复内耗。技术这东西，不一定要多酷炫，能在人最纠结的那几秒钟里帮上一把，就挺好。",
          ],
        },
      ],
    },
  },
  footerAboutTitle: "关于",
  footerHelpTitle: "帮助",
  footerContactTitle: "联系我",
  footerGithubLabel: "GitHub 仓库",
  contactFeedbackShort: "问题反馈",
  privacyPolicyLink: "隐私协议",
  userAgreementLink: "用户协议",
  changelogLink: "更新日志",
  changelogTitle: "更新日志",
  legalNavLabel: "协议导航",
  legalUpdatedAtLabel: "更新时间",
  legalEffectiveAtLabel: "生效时间",
  privacyPolicy: {
    title: "隐私协议",
    updatedAt: "2026年9月6日",
    effectiveAt: "2026年9月6日",
    intro:
      "欢迎使用 KnowIt。KnowIt 是一款以本地优先为设计原则的浏览器扩展，专注提升网页阅读效率。本隐私协议旨在说明我如何处理与你使用产品相关的信息，以及这些信息在本地、浏览器同步与第三方服务之间的边界。",
    sections: [
      {
        title: "第1条 定义",
        items: [
          {
            id: "1.1",
            text: "「KnowIt」指本浏览器扩展及其可按需安装的各类工具，包括但不限于页内文字查找、内容总结、划词翻译、页面导出等功能。",
          },
          {
            id: "1.2",
            text: "「本地数据」指保存在你当前设备或浏览器本地存储中的信息，例如配置、历史记录、激活状态等。",
          },
          {
            id: "1.3",
            text: "「第三方服务」指由你自行配置或选择使用的外部服务，例如模型服务商、爱发电支付平台、浏览器账号同步服务等。",
          },
        ],
      },
      {
        title: "第2条 我如何处理数据",
        items: [
          {
            id: "2.1",
            text: "本地优先：网页内容、选中文字、页内查找记录、总结文本、生成结果等，默认仅在本地处理，不会上传至 KnowIt 自有服务器。",
          },
          {
            id: "2.2",
            text: "API Key 浏览器保存：若你自行配置模型 API Key，该密钥保存在浏览器配置中，可能随已登录的 Chrome 账号在不同设备间同步；KnowIt 不会收集、存储或转发该密钥。",
          },
          {
            id: "2.3",
            text: "配置同步：工具安装状态、偏好设置等，可能通过浏览器自带的同步能力，跟随你已登录的 Google 账号在不同设备间同步。该同步由浏览器服务提供，KnowIt 不运营独立的云端账号系统。",
          },
          {
            id: "2.4",
            text: "激活信息：当你购买并激活高级功能时，可能需要填写订单号与绑定邮箱，以便完成授权校验。请妥善保管相关信息。",
          },
          {
            id: "2.5",
            text: "新标签页联网搜索：若你在新标签页使用搜索框，查询将通过浏览器 Chrome Search API 提交，由你设置的默认搜索引擎处理；KnowIt 不会替换、修改或记录你的搜索提供商设置与查询内容。",
          },
        ],
      },
      {
        title: "第3条 第三方服务与数据传输",
        items: [
          {
            id: "3.1",
            text: "使用 AI 相关功能时，你主动发起的请求内容会被发送至你配置的模型服务商。KnowIt 不控制该服务商如何处理数据，请自行阅读并确认其隐私政策与计费规则。",
          },
          {
            id: "3.2",
            text: "支付与激活相关流程可能涉及爱发电等第三方平台。相关支付信息由对应平台处理，KnowIt 仅用于完成功能授权所需的必要校验。",
          },
          {
            id: "3.3",
            text: "若你通过 GitHub Issues、邮件等方式联系我，你主动提供的联系方式与反馈内容将仅用于沟通与问题处理。",
          },
        ],
      },
      {
        title: "第4条 你的权利与选择",
        items: [
          {
            id: "4.1",
            text: "你可以随时在扩展设置中修改、清空本地配置与历史记录（具体范围以产品功能为准）。",
          },
          {
            id: "4.2",
            text: "你可以选择是否配置第三方模型服务；不配置时，相关 AI 功能将无法使用或能力受限。",
          },
          {
            id: "4.3",
            text: "你可以关闭或退出浏览器账号同步，以减少配置在不同设备间的流转。",
          },
        ],
      },
      {
        title: "第5条 协议更新与联系我",
        paragraphs: [
          "我可能根据产品功能变化更新本隐私协议。更新后的协议将在产品内展示，并自公布之日起生效。如你继续使用 KnowIt，即视为知悉并同意更新后的内容。",
          "如对本协议有任何疑问，可通过底部栏公示的邮箱或 GitHub Issues 与我联系。",
        ],
      },
    ],
  },
  userAgreement: {
    title: "用户协议",
    updatedAt: "2026年9月6日",
    effectiveAt: "2026年9月6日",
    intro:
      "本用户协议是你与 KnowIt 之间关于使用本扩展及其中工具的法律协议。开始使用即表示你已阅读、理解并同意接受本协议。若你不同意，请停止使用本产品。",
    sections: [
      {
        title: "第1条 服务说明",
        items: [
          {
            id: "1.1",
            text: "KnowIt 提供浏览器扩展形态的网页阅读效率工具，支持按需安装其中的工具，帮助你完成页内查找、总结、翻译、导出等工作。新标签页中的联网搜索由浏览器默认搜索引擎处理，KnowIt 不提供或替换默认搜索服务。",
          },
          {
            id: "1.2",
            text: "KnowIt 以本地优先方式运行。除你主动使用并依赖的第三方服务外，核心处理默认发生在本地环境。",
          },
          {
            id: "1.3",
            text: "部分高级工具需购买并完成激活后方可使用；未激活不影响基础功能的正常使用（以产品实际开放范围为准）。",
          },
        ],
      },
      {
        title: "第2条 使用规则",
        items: [
          {
            id: "2.1",
            text: "你应合法、合规地使用 KnowIt，不得利用本产品从事侵犯他人合法权益、违反法律法规或干扰网络秩序的行为。",
          },
          {
            id: "2.2",
            text: "你应对通过 KnowIt 处理的内容拥有相应权利，或已获得合法授权；不得利用本产品处理你无权处理的内容。",
          },
          {
            id: "2.3",
            text: "你应妥善保管本地配置、API Key、激活订单号与绑定邮箱等信息。因个人保管不当导致的损失，由你自行承担。",
          },
        ],
      },
      {
        title: "第3条 激活与付费功能",
        items: [
          {
            id: "3.1",
            text: "部分高级功能需通过爱发电等渠道购买后，填写订单号完成激活。",
          },
          {
            id: "3.2",
            text: "每个爱发电订单号与绑定邮箱最多可激活 2 次，请谨慎操作并妥善保管；切换订单号可能导致相关付费工具被卸载。",
          },
          {
            id: "3.3",
            text: "支付、退款、发票等事宜以对应第三方支付/销售平台规则为准；KnowIt 仅负责在校验通过后开放相应功能。",
          },
        ],
      },
      {
        title: "第4条 第三方服务",
        items: [
          {
            id: "4.1",
            text: "当你启用 AI 功能时，请求将发送至你配置的模型服务商。服务可用性、费用、内容安全与数据处理均由该服务商负责。",
          },
          {
            id: "4.2",
            text: "KnowIt 不对第三方服务的稳定性、准确性、连续性或合规性作出保证，也不对其服务中断或内容结果承担责任。",
          },
        ],
      },
      {
        title: "第5条 免责声明与责任限制",
        items: [
          {
            id: "5.1",
            text: "KnowIt 按「现状」提供。受浏览器环境、网页结构、网络状况及第三方服务影响，功能可能出现延迟、失败或不完整输出。",
          },
          {
            id: "5.2",
            text: "你基于总结、翻译、生成等内容所作的判断与决策，应由你自行负责；KnowIt 不构成任何专业建议。",
          },
          {
            id: "5.3",
            text: "在法律允许的最大范围内，KnowIt 作者/维护者不对因使用或无法使用本产品而产生的间接、附带或后果性损失承担责任。",
          },
        ],
      },
      {
        title: "第6条 协议变更",
        paragraphs: [
          "我可能适时修订本协议。修订内容将在产品内更新展示。若修订涉及重大权利义务变化，我将尽可能以合理方式提示。你继续使用即视为接受修订后的协议。",
        ],
      },
      {
        title: "第7条 联系方式",
        paragraphs: [
          "如对本协议或产品使用有疑问，可通过底部栏公示的邮箱或 GitHub Issues 与我联系。",
        ],
      },
    ],
  },
  changelogEntries: [
    {
      version: "3.3.0",
      date: "2026-12-11",
      items: [
        "新增免费工具「书签整理」：检查打不开的链接，确认后删除失效书签，并查看收藏统计",
        "新标签页可以搜索并打开收藏夹",
        "支持合并重复网址，以及导入、导出书签",
        "书签整理中的智能分组需要激活，确认方案后才会移动书签",
      ],
    },
    {
      version: "3.2.3",
      date: "2026-12-01",
      items: [
        "修复插件隐私协议和用户协议地址错误",
      ],
    },
    {
      version: "3.2.2",
      date: "2026-10-09",
      items: [
        "修复广告清除识别错误",
      ],
    },
    {
      version: "3.2.1",
      date: "2026-09-30",
      items: [
        "新标签页右上角新增历史记录入口",
        "刷新历史记录页后，会记住上次选中的条目",
        "修复图片识别悬浮窗位置错乱",
        "修复图片识别可以选到不支持识图的模型",
        "更新模型列表",
        "新增模型选择建议",
      ],
    },
    {
      version: "3.2.0",
      date: "2026-09-21",
      items: [
        "文字搜索新增快捷侧边栏，查找更顺手",
        "元素检查器支持提取页面风格",
        "资源下载器支持右键描述图片",
        "优化新标签页的新闻展示",
      ],
    },
    {
      version: "3.1.0",
      date: "2026-09-11",
      items: [
        "网页输入框里也能直接翻译",
        "翻译会按原文自动判断要译成哪种语言",
        "翻译、划词识字、总结遇到明显不能处理的内容时，会给出相应提示，并优化了这类内容的处理方式",
        "同一时间只保留一个工具悬浮层，面板不会叠在一起",
        "AI 写作悬浮窗和其他工具对齐了样式",
        "全局小图标换成同一套",
        "新标签页加了官网入口",
      ],
    },
    {
      version: "3.0.0",
      date: "2026-09-01",
      items: [
        "重新设计工作台页面",
        "数据统计挪到工作台页面并重新设计",
        "重新设计历史记录页面",
        "重新设计新 tab 页",
        "新标签页搜索改用浏览器默认搜索引擎（Chrome Search API），不再内置搜索引擎切换",
        "划词翻译支持放大查看",
        "新增免费工具「元素检查器」：检查页面元素并吸取颜色",
        "新增免费工具「广告清除」：自动隐藏网页广告与推广浮层，支持撤销",
        "修复未启用工具时样式仍影响原网页、资源下载器无法打开的问题",
      ],
    },
    {
      version: "2.3.0",
      date: "2026-08-25",
      items: [
        "新增用户引导",
        "重新调整落地页",
        "新 tab 页风格调整",
      ],
    },
    {
      version: "2.2.0",
      date: "2026-08-20",
      items: [
        "重新整理激活状态与配置的同账号多地登录同步逻辑",
        "翻译结果支持本地缓存（上限 50 条），减少重复翻译",
        "全文翻译支持重新生成",
        "新增繁体中文界面语言支持",
        "AI翻译支持粘贴翻译",
        "优化底部栏，补充隐私协议、用户协议等说明入口",
        "修复历史列表快照无法展示、英文模式下 popup 样式异常等问题",
      ],
    },
    {
      version: "2.1.0",
      date: "2026-08-04",
      items: [
        "接入爱发电支付，支持购买后填写订单号激活高级功能",
        "全文总结支持暂停，并修复偶现内容解析失败的问题",
        "校对并优化产品相关文案内容",
        "整改底部栏，补充协议说明、更新日志与联系方式入口",
      ],
    },
  ],
};
