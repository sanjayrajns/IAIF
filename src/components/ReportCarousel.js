"use client";
import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { reports } from "@/data/content";
import styles from "./ReportCarousel.module.css";

export default function ReportCarousel() {
  const trackRef = useRef(null);
  const sectionRef = useScrollReveal();

  const scroll = (direction) => {
    if (!trackRef.current) return;
    const scrollAmount = 400;
    trackRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.section} id="reports-carousel" aria-label="Reports and updates" ref={sectionRef}>
      <div className={styles.header}>
        <div className="reveal">
          <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-2)" }}>
            Reports & Updates
          </p>
          <h2>Latest from IAIF</h2>
        </div>
        <div className={styles.navBtns}>
          <button
            className={styles.navBtn}
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className={styles.navBtn}
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.track} ref={trackRef}>
        {reports.map((report, i) => (
          <article className={styles.card} key={i}>
            <span className={styles.cardType}>{report.type}</span>
            <h3 className={styles.cardTitle}>{report.title}</h3>
            <p className={styles.cardExcerpt}>{report.excerpt}</p>
            <div className={styles.cardMeta}>
              <span className={styles.cardDate}>{report.date}</span>
              <svg className={styles.cardArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
