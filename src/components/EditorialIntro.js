"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { editorialIntro } from "@/data/content";

export default function EditorialIntro() {
  const sectionRef = useScrollReveal();

  return (
    <section
      className="section"
      style={{
        background: "var(--ivory)",
        textAlign: "center",
      }}
      id="editorial-intro"
      ref={sectionRef}
    >
      <div className="container-narrow">
        <div className="reveal" style={{ maxWidth: 820, margin: "0 auto" }}>
          <hr
            className="divider"
            style={{ margin: "0 auto var(--space-6)" }}
          />
          <blockquote
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              fontWeight: 300,
              lineHeight: 1.35,
              color: "var(--navy)",
              letterSpacing: "-0.01em",
              border: "none",
              padding: 0,
              margin: 0,
            }}
          >
            &ldquo;{editorialIntro.quote}&rdquo;
          </blockquote>
          <hr
            className="divider"
            style={{ margin: "var(--space-6) auto 0" }}
          />
        </div>
      </div>
    </section>
  );
}
