"use client";
import Link from "next/link";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { featuredPrograms } from "@/data/content";
import styles from "./ProgramGrid.module.css";

export default function ProgramGrid() {
  const sectionRef = useScrollReveal();

  return (
    <section className={styles.section} id="programs-grid" aria-label="Our programs" ref={sectionRef}>
      <div className={styles.container}>
        {/* Left Column: Sticky Header Content */}
        <div className={`${styles.headerCol} reveal`}>
          <div className={styles.stickyHeader}>
            <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-2)" }}>
              What We Do
            </p>
            <h2 className={styles.sectionTitle}>Programs & Initiatives</h2>
            <p className={styles.sectionDesc}>
              Activities designed to move beyond traditional classroom learning,
              focusing on holistic development that bridges the gap between academic curricula and industrial expectations.
            </p>
            <Link href="/programs" className={styles.ctaButton}>
              <span>View All Programs</span>
              <svg className={styles.ctaArrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right Column: Grid of program cards */}
        <div className={`${styles.gridCol} stagger-children`}>
          {featuredPrograms.map((program, i) => {
            const numStr = String(i + 1).padStart(2, "0");
            return (
              <Link
                href={`/programs/${program.slug}`}
                key={program.slug}
                className={`${styles.cardWrap} reveal`}
              >
                <article className={styles.card}>
                  <div className={styles.cardImageWrap}>
                    <Image
                      src={program.image}
                      alt={program.title}
                      width={640}
                      height={400}
                      className={styles.cardImage}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.cardHeader}>
                      <span className={styles.cardCategory}>{program.category}</span>
                      <span className={styles.cardNum}>{numStr}</span>
                    </div>
                    <h3 className={styles.cardTitle}>{program.title}</h3>
                    <p className={styles.cardDesc}>{program.shortDesc}</p>
                    <div className={styles.cardFooter}>
                      <div className={styles.cardOutcome}>
                        <span className={styles.outcomeLine} />
                        <span className={styles.outcomeText}>{program.outcome}</span>
                      </div>
                      <span className={styles.exploreLink}>
                        Explore
                        <svg className={styles.exploreArrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
