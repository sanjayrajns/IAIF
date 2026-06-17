"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Newsletter.module.css";

export default function Newsletter() {
  const sectionRef = useScrollReveal();

  return (
    <section className={styles.section} id="newsletter" aria-label="Newsletter signup" ref={sectionRef}>
      <div className={styles.inner}>
        <div className="reveal">
          <hr className={styles.divider} />
          <h2 className={styles.headline}>Stay Connected</h2>
          <p className={styles.subline}>
            Join our community of educators, industry leaders, and changemakers
            building a self-reliant Bharat.
          </p>
          <form
            className={styles.form}
            onSubmit={(e) => e.preventDefault()}
            id="newsletter-form"
          >
            <input
              type="email"
              className={styles.input}
              placeholder="Enter your email address"
              required
              aria-label="Email address"
              id="newsletter-email"
            />
            <button type="submit" className={styles.submitBtn}>
              Subscribe
            </button>
          </form>
          <p className={styles.privacy}>
            We respect your privacy. No spam, just impact updates.
          </p>
        </div>
      </div>
    </section>
  );
}
