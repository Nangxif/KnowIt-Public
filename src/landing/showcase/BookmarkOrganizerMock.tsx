import { DownOutlined, SearchOutlined } from "@ant-design/icons";

import { useTranslation } from "@/i18n/context";

import BrowserFrame from "./BrowserFrame";
import { SHOWCASE_ANCHORS } from "./calloutPlacements";
import styles from "./mocks.module.css";

const YEAR_BARS = [
  { label: "18", height: 22, peak: false },
  { label: "", height: 34, peak: false },
  { label: "", height: 28, peak: false },
  { label: "", height: 46, peak: false },
  { label: "22", height: 58, peak: false },
  { label: "", height: 40, peak: false },
  { label: "24", height: 100, peak: true },
  { label: "", height: 68, peak: false },
  { label: "26", height: 36, peak: false },
] as const;

function DuplicateBrace() {
  return (
    <span className={styles.bookmarkBrace} aria-hidden="true">
      <svg className={styles.bookmarkBraceEnd} viewBox="0 0 26 12">
        <path
          d="M4.75 2.25 C8.5 2.25 13 3.6 13 7 V12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <svg className={styles.bookmarkBraceStem} viewBox="0 0 26 8" preserveAspectRatio="none">
        <line x1="13" y1="0" x2="13" y2="8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg className={styles.bookmarkBracePoint} viewBox="0 0 26 20">
        <path
          d="M13 0 V5 Q13 10 21.5 10 Q13 10 13 15 V20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <svg className={styles.bookmarkBraceStem} viewBox="0 0 26 8" preserveAspectRatio="none">
        <line x1="13" y1="0" x2="13" y2="8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg className={styles.bookmarkBraceEnd} viewBox="0 0 26 12">
        <path
          d="M4.75 9.75 C8.5 9.75 13 8.4 13 5 V0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export default function BookmarkOrganizerMock() {
  const { text } = useTranslation();
  const mock = text.showcaseMock.bookmarkOrganizer;

  return (
    <BrowserFrame>
      <div className={styles.bookmarkScene}>
        <header className={styles.bookmarkHead}>
          <span className={styles.bookmarkBrand}>
            <span className={styles.bookmarkMark} />
            <strong>{mock.title}</strong>
          </span>
          <span className={styles.bookmarkTools}>
            {mock.tools}
            <DownOutlined />
          </span>
        </header>

        <div className={styles.bookmarkSearch}>
          <SearchOutlined />
          <span>{mock.searchPlaceholder}</span>
        </div>

        <div
          className={styles.bookmarkStats}
          data-showcase-anchor={SHOWCASE_ANCHORS.bookmarkPanel}
        >
          {mock.metrics.map((metric) => (
            <div key={metric.label} className={styles.bookmarkStat}>
              <span className={styles.bookmarkStatValue}>{metric.value}</span>
              <span className={styles.bookmarkStatLabel}>{metric.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.bookmarkBoard}>
          <section className={styles.bookmarkCard}>
            <div className={styles.bookmarkCardTitle}>{mock.yearsHeading}</div>
            <div className={styles.bookmarkYears}>
              {YEAR_BARS.map((bar, index) => (
                <span key={index} className={styles.bookmarkYear}>
                  <span
                    className={
                      bar.peak
                        ? `${styles.bookmarkYearBar} ${styles.bookmarkYearBarPeak}`
                        : styles.bookmarkYearBar
                    }
                    style={{ height: `${bar.height}%` }}
                  />
                  <span
                    className={
                      bar.peak
                        ? `${styles.bookmarkYearLabel} ${styles.bookmarkYearLabelPeak}`
                        : styles.bookmarkYearLabel
                    }
                  >
                    {bar.label}
                  </span>
                </span>
              ))}
            </div>
          </section>

          <section className={styles.bookmarkCard}>
            <div className={styles.bookmarkCardTitle}>{mock.duplicatesHeading}</div>
            <div className={styles.bookmarkDupGroup}>
              <div className={styles.bookmarkDupUrl}>{mock.duplicateUrl}</div>
              <div className={styles.bookmarkDupCluster}>
                <div className={styles.bookmarkDupCopies}>
                  {mock.copies.map((copy) => (
                    <div key={copy.path} className={styles.bookmarkCopy}>
                      <span className={styles.bookmarkCopyTitle}>{copy.title}</span>
                      <span className={styles.bookmarkCopyPath}>{copy.path}</span>
                    </div>
                  ))}
                </div>
                <DuplicateBrace />
                <span className={styles.bookmarkMerge}>{mock.merge}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </BrowserFrame>
  );
}
