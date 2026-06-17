"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCountUp } from "@/hooks/useCountUp";
import { impactStats, reports, testimonials } from "@/data/content";
import Image from "next/image";

function StatCard({ value, suffix, label }) {
  const { ref, display } = useCountUp(value, { suffix, duration: 1400 });
  return (
    <div ref={ref} style={{
      background: "var(--card-white)", border: "1px solid var(--hairline)",
      borderRadius: "var(--radius-md)", padding: "var(--space-6)", textAlign: "center",
    }}>
      <span style={{
        fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 5vw, 4rem)",
        fontWeight: 600, color: "var(--navy)", lineHeight: 1, display: "block",
      }}>
        {display}
      </span>
      <span className="caption" style={{ color: "var(--charcoal)", opacity: 0.5, marginTop: "var(--space-2)", display: "block" }}>
        {label}
      </span>
    </div>
  );
}

export default function ImpactContent() {
  const statsRef = useScrollReveal();
  const storiesRef = useScrollReveal();
  const reportsRef = useScrollReveal();

  return (
    <>
      <section style={{ background: "var(--navy)", paddingTop: "10rem", paddingBottom: "var(--section-pad-y-sm)" }}>
        <div className="container">
          <p className="caption" style={{ color: "var(--gold)", marginBottom: "var(--space-3)" }}>Our Impact</p>
          <h1 style={{ color: "var(--white)", maxWidth: 700 }}>Measurable Outcomes, Real Change</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "var(--space-3)", maxWidth: 600 }}>
            Every activity at IAIF is designed with measurable outcomes. Here is a snapshot of our collective impact across Bharat.
          </p>
        </div>
      </section>

      {/* Stats Dashboard */}
      <section className="section" id="stats" ref={statsRef}>
        <div className="container">
          <div className="reveal" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: "var(--space-4)",
          }}>
            {impactStats.map((stat, i) => (
              <StatCard key={i} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section" id="stories" ref={storiesRef} style={{ background: "var(--card-white)" }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "var(--space-8)" }}>
            <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-2)" }}>Success Stories</p>
            <h2>Voices of Impact</h2>
          </div>
          <div className="stagger-children" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "var(--space-6)",
          }}>
            {testimonials.map((t, i) => (
              <div key={i} className="reveal" style={{
                display: "flex", gap: "var(--space-4)", alignItems: "flex-start",
                background: "var(--ivory)", padding: "var(--space-5)", borderRadius: "var(--radius-md)",
                border: "1px solid var(--hairline)",
              }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%", overflow: "hidden", flexShrink: 0, position: "relative",
                }}>
                  <Image src={t.image} alt={t.name} fill style={{ objectFit: "cover" }} sizes="64px" />
                </div>
                <div>
                  <blockquote style={{
                    fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "var(--text-body)",
                    fontWeight: 400, lineHeight: 1.5, color: "var(--navy)", margin: 0, marginBottom: "var(--space-3)",
                  }}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <p style={{ fontWeight: 600, fontSize: "var(--text-small)", color: "var(--navy)", margin: 0 }}>{t.name}</p>
                  <p style={{ fontSize: "var(--text-caption)", color: "var(--charcoal)", opacity: 0.5, margin: 0 }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section className="section" id="reports" ref={reportsRef}>
        <div className="container">
          <div className="reveal" style={{ marginBottom: "var(--space-8)" }}>
            <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-2)" }}>Reports & Publications</p>
            <h2>Annual Reports</h2>
          </div>
          <div className="stagger-children" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
            gap: "var(--space-4)",
          }}>
            {reports.map((r, i) => (
              <article key={i} className="reveal card" style={{ padding: "var(--space-5)" }}>
                <span className="tag tag-terracotta" style={{ marginBottom: "var(--space-2)" }}>{r.type}</span>
                <h3 style={{ fontSize: "var(--text-h3)", marginBottom: "var(--space-2)", color: "var(--navy)" }}>{r.title}</h3>
                <p style={{ fontSize: "var(--text-small)", color: "var(--charcoal)", opacity: 0.7, lineHeight: 1.5, flex: 1 }}>
                  {r.excerpt}
                </p>
                <p style={{ fontSize: "var(--text-caption)", color: "var(--charcoal)", opacity: 0.4, marginTop: "var(--space-3)" }}>{r.date}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
