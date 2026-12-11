export const LOCALES = ["zh-CN", "zh-TW", "en-US"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_DISPLAY_NAMES: Record<Locale, string> = {
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  "en-US": "English",
};

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  "zh-CN": "zh-CN",
  "zh-TW": "zh-TW",
  "en-US": "en",
};

export const LOCALE_LABELS: Record<Locale, string> = {
  "zh-CN": "简体",
  "zh-TW": "繁體",
  "en-US": "EN",
};

export type AppId =
  | "text-search"
  | "media-downloader"
  | "ad-cleaner"
  | "element-inspector"
  | "bookmark-organizer"
  | "page-export"
  | "content-summary"
  | "selection-translate"
  | "word-inspector"
  | "smart-writer";

export type AppCategory = "efficiency" | "ai" | "development";

export type LegalSection = {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly { id: string; text: string }[];
};

export type LegalDocument = {
  title: string;
  updatedAt: string;
  effectiveAt: string;
  intro: string;
  sections: readonly LegalSection[];
};

export type ChangelogEntry = {
  version: string;
  date: string;
  items: readonly string[];
};

export type ShowcaseMockMessages = {
  textSearch: {
    placeholder: string;
    query: string;
    matchCount: string;
  };
  mediaDownloader: {
    panelTitle: string;
    filterAll: string;
    filterImages: string;
    filterVideos: string;
    selectedCount: string;
    downloadAction: string;
  };
  pageExport: {
    panelTitle: string;
    previewLabel: string;
    copyAction: string;
    exportAction: string;
  };
  contentSummary: {
    panelTitle: string;
    generating: string;
    keyPointsLabel: string;
    keyPoints: readonly string[];
  };
  selectionTranslate: {
    selectedText: string;
    toolbarTranslate: string;
    toolbarSummarize: string;
    resultLabel: string;
    resultText: string;
  };
  wordInspector: {
    selectedWord: string;
    toolbarInspect: string;
    pinyinLabel: string;
    pinyin: string;
    meaningLabel: string;
    meaning: string;
  };
  smartWriter: {
    draftText: string;
    assistantTitle: string;
    presets: readonly string[];
    applyAction: string;
  };
  adCleaner: {
    promoLabel: string;
    adLabel: string;
    cleaned: string;
    undo: string;
  };
  elementInspector: {
    tagName: string;
    copyCss: string;
    sectionIdentity: string;
    sectionSize: string;
    sectionLayout: string;
    sectionTypography: string;
    sectionFill: string;
    labelTag: string;
    labelClass: string;
    classValue: string;
    labelWidth: string;
    labelHeight: string;
    widthValue: string;
    heightValue: string;
    labelDisplay: string;
    displayValue: string;
    labelFont: string;
    fontValue: string;
    labelColor: string;
    colorValue: string;
    labelBackground: string;
    backgroundValue: string;
    modeInspect: string;
    modeEyedropper: string;
  };
  bookmarkOrganizer: {
    title: string;
    tools: string;
    searchPlaceholder: string;
    metrics: readonly { value: string; label: string }[];
    yearsHeading: string;
    duplicatesHeading: string;
    duplicateUrl: string;
    copies: readonly { title: string; path: string }[];
    merge: string;
  };
};

export type PhilosophySection = {
  title?: string;
  /** 3 renders the heading as a nested subsection; defaults to 2. */
  level?: 2 | 3;
  paragraphs?: readonly string[];
  items?: readonly { label: string; text: string }[];
};

export type PhilosophyDoc = {
  intro?: string;
  sections?: readonly PhilosophySection[];
  why?: readonly string[];
  craft?: readonly string[];
  not?: readonly string[];
};

export type PromoSlideCopy = {
  lead: string;
  rest: string;
  subtitle: string;
};

export type PromoStatsMetricCopy = {
  label: string;
  value: string;
  unit: string;
  caption: string;
};

export type PromoStatsMessages = {
  lead: string;
  rest: string;
  subtitle: string;
  panelTitle: string;
  panelHint: string;
  days: PromoStatsMetricCopy;
  uses: PromoStatsMetricCopy;
  tokens: PromoStatsMetricCopy;
  success: PromoStatsMetricCopy;
  latency: PromoStatsMetricCopy;
};

export type PromoMessages = {
  brandKicker: string;
  brand: PromoSlideCopy;
  popup: PromoSlideCopy;
  privacy: PromoSlideCopy;
  privacyLocal: string;
  privacySync: string;
  privacyKey: string;
  setup: PromoSlideCopy;
  workbenchTitle: string;
  localTitle: string;
  localPageContent: string;
  localFindHistory: string;
  localGenerations: string;
  storeName: string;
  addToChrome: string;
  storeRating: string;
  storeShare: string;
  storeType: string;
  storeCategory: string;
  stats: PromoStatsMessages;
  tileHeadline: string;
  previewPrev: string;
  previewNext: string;
  previewCapture: string;
  previewHint: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Messages = {
  documentTitle: string;
  seoHomeDescription: string;
  seoKeywords: string;
  seoShareImageAlt: string;
  entityDefinition: string;
  faqTitle: string;
  faqItems: readonly FaqItem[];
  seoFaqTitle: string;
  seoFaqDescription: string;
  seoFaqKeywords: string;
  seoPrivacyTitle: string;
  seoPrivacyDescription: string;
  seoPrivacyKeywords: string;
  seoTermsTitle: string;
  seoTermsDescription: string;
  seoTermsKeywords: string;
  seoChangelogTitle: string;
  seoChangelogDescription: string;
  seoChangelogKeywords: string;
  seoCreatorTitle: string;
  seoCreatorDescription: string;
  seoCreatorKeywords: string;
  toolSeoTitles: Record<AppId, string>;
  toolSeoDescriptions: Record<AppId, string>;
  toolSeoKeywords: Record<AppId, string>;
  toolFactsTitle: string;
  toolFactDoesLabel: string;
  toolFactPrivacy: string;
  toolFactByok: string;
  toolFactPriceFree: string;
  toolFactPricePremium: string;
  /** Replaces the generic free/paid line on a tool's doc page. */
  toolFactPriceOverride: Partial<Record<AppId, string>>;
  /** Extra facts shown after the price line. */
  toolFactExtras: Partial<Record<AppId, readonly string[]>>;
  toolFactFaqLink: string;
  footerResourcesTitle: string;
  localeLabel: string;
  languageMenuTitle: string;
  switchToLight: string;
  switchToDark: string;
  navHighlights: string;
  navShowcase: string;
  navApps: string;
  navPricing: string;
  navDocs: string;
  navInstall: string;
  installChrome: string;
  installEdge: string;
  installGithub: string;
  brandHomeLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroInstall: string;
  heroPurchase: string;
  highlightsTitle: string;
  highlightsSubtitle: string;
  highlightMarketplaceTitle: string;
  highlightMarketplaceBody: string;
  highlightPrivacyTitle: string;
  highlightPrivacyBody: string;
  highlightByokTitle: string;
  highlightByokBody: string;
  highlightUxTitle: string;
  highlightUxBody: string;
  promo: PromoMessages;
  appsTitle: string;
  appsSubtitle: string;
  paidTag: string;
  freeTag: string;
  detailsTitle: string;
  detailsClose: string;
  categoryEfficiency: string;
  categoryAi: string;
  categoryDevelopment: string;
  appNames: Record<AppId, string>;
  appDescriptions: Record<AppId, string>;
  showcaseTitle: string;
  showcaseSubtitle: string;
  showcaseCaptions: Record<AppId, string>;
  showcaseMock: ShowcaseMockMessages;
  pricingTitle: string;
  pricingSubtitle: string;
  freePlan: string;
  freePrice: string;
  freeDescription: string;
  lifetimePlan: string;
  lifetimePrice: string;
  lifetimeDescription: string;
  pricingFeatures: readonly string[];
  purchaseAction: string;
  activationHint: string;
  creatorNoteTitle: string;
  creatorNoteSubtitle: string;
  creatorNoteParagraphs: readonly string[];
  creatorNoteSignOff: string;
  creatorNoteDate: string;
  docsTitle: string;
  docsNavLabel: string;
  docsGroupApps: string;
  philosophyTitle: string;
  philosophyWhyTitle: string;
  philosophyCraftTitle: string;
  philosophyNotTitle: string;
  philosophyLink: string;
  appPhilosophy: Record<AppId, PhilosophyDoc>;
  footerAboutTitle: string;
  footerHelpTitle: string;
  footerContactTitle: string;
  footerGithubLabel: string;
  contactFeedbackShort: string;
  privacyPolicyLink: string;
  userAgreementLink: string;
  changelogLink: string;
  changelogTitle: string;
  legalNavLabel: string;
  legalUpdatedAtLabel: string;
  legalEffectiveAtLabel: string;
  privacyPolicy: LegalDocument;
  userAgreement: LegalDocument;
  changelogEntries: readonly ChangelogEntry[];
};
