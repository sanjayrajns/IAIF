"use client";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { testimonials } from "@/data/content";
import styles from "./Testimonial.module.css";

export default function Testimonial() {
  const sectionRef = useScrollReveal();
  const t = testimonials[0];

  return (
    <section className={styles.section} id="testimonial" aria-label="Testimonial" ref={sectionRef}>
      <div className={styles.inner}>
        <div className={`${styles.imageWrap} reveal`}>
          <Image
            src={t.image}
            alt={t.name}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className={`${styles.content} reveal reveal-delay-2`}>
          <div className={styles.eyebrow}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M8 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="caption">Success Story</span>
          </div>
          <blockquote className={styles.quote}>
            {t.quote}
          </blockquote>
          <div className={styles.attribution}>
            <span className={styles.name}>{t.name}</span>
            <span className={styles.role}>{t.role}</span>
            <span className={styles.program}>{t.program}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
