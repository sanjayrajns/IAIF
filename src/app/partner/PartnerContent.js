"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Partner.module.css";

export default function PartnerContent() {
  const containerRef = useScrollReveal();
  const [activeAccordion, setActiveAccordion] = useState(0);

  const accordionData = [
    {
      title: "Move the needle on social change",
      description: "Our expansive sector expertise and global reach allow us to drive influence over a wide range of issues, setting the bar for cutting-edge impact in Bharat's community development.",
      linkText: "Explore the map",
      linkHref: "/impact",
      image: "/images/student-ideathon.png"
    },
    {
      title: "Advance groundbreaking insights",
      description: "We publish detailed research, share insights with the developmental and educational sectors, and design syllabus structures to scale capacity building.",
      linkText: "Read our publications",
      linkHref: "/impact#reports",
      image: "/images/faculty-workshop.png"
    },
    {
      title: "Network for impact",
      description: "Collaborate with a distinguished national collective of corporate leaders, academic boards, and industry experts to scale impact across the nation.",
      linkText: "Join our network",
      linkHref: "/get-involved",
      image: "/images/expert-mentoring.png"
    }
  ];

  const partners = [
    { name: "Autodesk Foundation", subtitle: "Strategic Partner" },
    { name: "BID Lab", subtitle: "Innovation Partner" },
    { name: "Bank of America", subtitle: "Founding Sponsor" },
    { name: "Challenge Fund", subtitle: "Youth Employment" },
    { name: "Signature Trust", subtitle: "Development Partner" },
    { name: "EY", subtitle: "Knowledge Partner" },
    { name: "UK International Development", subtitle: "Global Support" },
    { name: "Futura", subtitle: "Ecosystem Partner" },
    { name: "Fundación Grupo Bancolombia", subtitle: "South America Support" }
  ];

  // Fill up the rest of the 21 slots in the logo grid with placeholders
  const totalGridSlots = 21;
  const placeholdersCount = totalGridSlots - partners.length;
  const placeholderSlots = Array.from({ length: placeholdersCount });

  return (
    <div className={styles.pageContent} ref={containerRef}>
      <div className={styles.container}>
        
        {/* HERO SECTION */}
        <section className={`${styles.section} reveal`}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <span className={styles.heroSubtitle}>Institutional Alliances</span>
              <h1 className={styles.heroTitle}>Partner with us</h1>
              <p className={styles.heroDesc}>
                We help corporations, governments, foundations, and other institutions create influence and achieve impact.
              </p>
              <Link href="/contact" className={styles.outlineBtn}>
                Become a Partner
              </Link>
            </div>
            <div className={styles.heroImageWrapper}>
              <Image
                src="/images/hero-collaboration.png"
                alt="Partnering for social change in Bharat"
                fill
                priority
                className={styles.heroImage}
              />
            </div>
          </div>
        </section>

        {/* FULL WIDTH LINE */}
        <hr className={styles.fullWidthLine} />

        {/* WHAT WE BRING TO THE TABLE SECTION */}
        <section className={`${styles.section} reveal`}>
          <div className={styles.twoColGrid}>
            <h2 className={styles.twoColTitle}>What we bring to the table</h2>
            <p className={styles.twoColText}>
              A national footprint, a proven track record of impact, and a reputation for shaping academic and industrial synergy to solve key professional developmental gaps.
            </p>
          </div>
        </section>

        {/* INTERACTIVE ACCORDION & IMAGE SWAPPER SECTION */}
        <section className={`${styles.section} reveal`}>
          <div className={styles.accordionGrid}>
            <div className={styles.accordionList}>
              {accordionData.map((item, index) => {
                const isActive = activeAccordion === index;
                return (
                  <div key={index} className={styles.accordionItem}>
                    <button 
                      className={styles.accordionHeader}
                      onClick={() => setActiveAccordion(index)}
                      aria-expanded={isActive}
                    >
                      <h3 className={styles.accordionTitle}>{item.title}</h3>
                      <span className={`${styles.accordionIcon} ${isActive ? styles.accordionIconActive : ""}`}>
                        +
                      </span>
                    </button>
                    <div className={`${styles.accordionContent} ${isActive ? styles.accordionContentActive : ""}`}>
                      <p className={styles.accordionText}>{item.description}</p>
                      <Link href={item.linkHref} className={styles.accordionLink}>
                        {item.linkText} <span style={{ fontSize: "1.1em" }}>→</span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={styles.accordionImageWrapper}>
              {accordionData.map((item, index) => (
                <Image
                  key={index}
                  src={item.image}
                  alt={item.title}
                  fill
                  className={styles.accordionImage}
                  style={{
                    opacity: activeAccordion === index ? 1 : 0,
                    zIndex: activeAccordion === index ? 2 : 1,
                    transition: "opacity var(--duration-normal) var(--ease-out)"
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FULL WIDTH LINE */}
        <hr className={styles.fullWidthLine} />

        {/* PAVE THE WAY SECTION */}
        <section className={`${styles.section} reveal`}>
          <div className={styles.twoColGrid}>
            <h2 className={styles.twoColTitle}>
              Pave the way towards your social impact goals.
            </h2>
            <p className={styles.twoColText}>
              We understand the root causes of academic-industry misalignment, that's why continuous skill development, ethics, and values-based curriculum enhancements are staples of our operational strategies.
            </p>
          </div>
        </section>

        {/* LARGE FEATURE CARD BANNER (CLIMATE RESILIENCE EQUIVALENT) */}
        <section className="reveal">
          <div className={styles.bannerCard}>
            <div className={styles.bannerContent}>
              <h2 className={styles.bannerTitle}>Capacity resilience</h2>
              <p className={styles.bannerDesc}>
                Bharat's young workforce is the least responsible for systemic academic gaps yet the most impacted by underemployment. Across technology, project learning, and mentorship, building professional capacity is a priority in our solutions.
              </p>
              <Link href="/about" className={styles.whiteOutlineBtn}>
                Learn more
              </Link>
            </div>
            <div className={styles.bannerImageWrapper}>
              <Image
                src="/images/reading-culture.png"
                alt="Capacity building and mentoring at IAIF"
                fill
                className={styles.bannerImage}
              />
            </div>
          </div>
        </section>

        {/* LOGO GRID SECTION */}
        <section className={`${styles.section} reveal`}>
          <div className={styles.logoGridSection}>
            <div className={styles.logoInfo}>
              <h2 className={styles.logoTitle}>Together, we can build a world based on dignity.</h2>
              <p className={styles.logoDesc}>
                Our Partners make our work possible and share our dedication to tackle the toughest problems of poverty and the skills gap.
              </p>
            </div>
            <div className={styles.logoGrid}>
              {partners.map((partner, index) => (
                <div key={index} className={`${styles.logoBox} ${styles.logoBoxActive}`}>
                  <div className={styles.logoText}>
                    {partner.name}
                    <span className={styles.logoSubtitle}>{partner.subtitle}</span>
                  </div>
                </div>
              ))}
              {placeholderSlots.map((_, index) => (
                <div key={`placeholder-${index}`} className={styles.logoBox} />
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
