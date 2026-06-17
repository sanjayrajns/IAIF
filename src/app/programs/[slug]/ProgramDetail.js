"use client";
import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { programs } from "@/data/content";

export default function ProgramDetail({ program }) {
  const contentRef = useScrollReveal();
  const related = programs.filter((p) => p.slug !== program.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section style={{
        background: "var(--navy)", paddingTop: "10rem", paddingBottom: "var(--space-8)",
      }}>
        <div className="container">
          <Link href="/programs" style={{
            display: "inline-flex", alignItems: "center", gap: "var(--space-1)",
            color: "rgba(255,255,255,0.6)", fontSize: "var(--text-small)", textDecoration: "none",
            marginBottom: "var(--space-4)",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 19l-7-7 7-7" />
            </svg>
            All Programs
          </Link>
          <span className="tag" style={{ background: "rgba(168,93,59,0.2)", color: "var(--gold)", marginBottom: "var(--space-3)", display: "inline-block" }}>
            {program.category}
          </span>
          <h1 style={{ color: "var(--white)", maxWidth: 700 }}>{program.title}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="section" ref={contentRef}>
        <div className="container">
          <div className="reveal" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "var(--space-8)",
          }}>
            <div>
              <div style={{
                borderRadius: "var(--radius-lg)", overflow: "hidden",
                aspectRatio: "16/10", position: "relative", marginBottom: "var(--space-6)",
              }}>
                <Image src={program.image} alt={program.title} fill style={{ objectFit: "cover", filter: "saturate(0.9)" }} sizes="(max-width: 768px) 100vw, 60vw" />
              </div>

              <h2 style={{ marginBottom: "var(--space-4)" }}>About This Program</h2>
              <p style={{ lineHeight: 1.7, color: "var(--charcoal)" }}>{program.fullDesc}</p>

              <div style={{
                background: "var(--navy)", borderRadius: "var(--radius-md)", padding: "var(--space-5)",
                marginTop: "var(--space-6)", display: "flex", alignItems: "center", gap: "var(--space-4)",
              }}>
                <div>
                  <p className="caption" style={{ color: "var(--gold)", marginBottom: "var(--space-1)" }}>Key Outcome</p>
                  <span style={{
                    fontFamily: "var(--font-display)", fontSize: "var(--text-h2)", fontWeight: 600, color: "var(--white)",
                  }}>
                    {program.outcome}
                  </span>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div style={{
                background: "var(--card-white)", border: "1px solid var(--hairline)",
                borderRadius: "var(--radius-md)", padding: "var(--space-5)", marginBottom: "var(--space-4)",
              }}>
                <h3 style={{ fontSize: "1.125rem", marginBottom: "var(--space-3)" }}>Get Involved</h3>
                <p style={{ fontSize: "var(--text-small)", color: "var(--charcoal)", opacity: 0.7, lineHeight: 1.5 }}>
                  Interested in participating or contributing to this program? Join our movement and make a difference.
                </p>
                <Link href="/get-involved" className="btn btn-primary" style={{ width: "100%", marginTop: "var(--space-3)" }}>
                  Join the Movement
                </Link>
              </div>

              <div style={{
                background: "var(--card-white)", border: "1px solid var(--hairline)",
                borderRadius: "var(--radius-md)", padding: "var(--space-5)",
              }}>
                <h3 style={{ fontSize: "1.125rem", marginBottom: "var(--space-3)" }}>Related Programs</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/programs/${r.slug}`}
                      style={{
                        display: "flex", alignItems: "center", gap: "var(--space-2)",
                        padding: "var(--space-2)", borderRadius: "var(--radius-sm)",
                        textDecoration: "none", transition: "background var(--duration-fast) var(--ease-out)",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "var(--navy-05)"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                    >
                      <span style={{ width: 12, height: 2, background: "var(--gold)", flexShrink: 0 }} />
                      <span style={{ fontSize: "var(--text-small)", fontWeight: 500, color: "var(--navy)" }}>
                        {r.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
