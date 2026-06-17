"use client";
import Link from "next/link";
import Image from "next/image";
import { hero, impactStats } from "@/data/content";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="hero" aria-label="Hero">
      {/* Background image */}
      <div className={styles.heroBg}>
        <Image
          src="/images/hero-collaboration.png"
          alt="IAIF professionals and students collaborating"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Content */}
      <div className={styles.heroContent}>
        <p className={styles.heroEyebrow}>Industry-Academia Interaction Forum</p>
        <h1 className={styles.heroHeadline}>{hero.headline}</h1>
        <p className={styles.heroSubline}>{hero.subline}</p>
        
        <div className={styles.heroAimBox}>
          <p className={styles.heroAimText}>
            <strong>Our Aim:</strong> To bridge the gap between academic curricula and industrial expectations, ensuring every student has the practical skills and ethical foundation to contribute to a self-reliant Bharat.
          </p>
          <Link href="/about" className={styles.heroAimCta}>
            Read the IAIF Code <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.heroCtas}>
          <Link href={hero.cta1.href} className="btn btn-primary">
            {hero.cta1.label}
          </Link>
          <Link href={hero.cta2.href} className="btn btn-outline-light">
            {hero.cta2.label}
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
