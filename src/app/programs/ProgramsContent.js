"use client";
import Link from "next/link";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { programs } from "@/data/content";

export default function ProgramsContent() {
  const sectionRef = useScrollReveal();

  return (
    <>
      <section style={{ background: "var(--navy)", paddingTop: "10rem", paddingBottom: "var(--section-pad-y-sm)" }}>
        <div className="container">
          <p className="caption" style={{ color: "var(--gold)", marginBottom: "var(--space-3)" }}>What We Do</p>
          <h1 style={{ color: "var(--white)", maxWidth: 700 }}>Programs & Initiatives</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "var(--space-3)", maxWidth: 600 }}>
            Activities designed to move beyond traditional classroom learning, focusing on holistic development that bridges the gap between academic curricula and industrial expectations.
          </p>
        </div>
      </section>

      <section className="section" ref={sectionRef}>
        <div className="container">
          <div className="stagger-children" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: "var(--space-4)",
          }}>
            {programs.map((program) => (
              <Link
                key={program.slug}
                href={`/programs/${program.slug}`}
                className="reveal"
                style={{ textDecoration: "none" }}
              >
                <article className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <div style={{ overflow: "hidden", aspectRatio: "16/10" }}>
                    <Image
                      src={program.image}
                      alt={program.title}
                      width={640}
                      height={400}
                      className="card-image"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="card-body" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                    <span className="tag tag-terracotta" style={{ alignSelf: "flex-start", marginBottom: "var(--space-2)" }}>
                      {program.category}
                    </span>
                    <h3 style={{ fontSize: "var(--text-h3)", marginBottom: "var(--space-2)", color: "var(--navy)" }}>
                      {program.title}
                    </h3>
                    <p style={{ fontSize: "var(--text-small)", color: "var(--charcoal)", opacity: 0.7, lineHeight: 1.5, flex: 1 }}>
                      {program.shortDesc}
                    </p>
                    <div style={{
                      display: "flex", alignItems: "center", gap: "var(--space-1)",
                      marginTop: "var(--space-3)", paddingTop: "var(--space-3)", borderTop: "1px solid var(--hairline)",
                      fontFamily: "var(--font-display)", fontSize: "0.9375rem", fontWeight: 500, color: "var(--navy)",
                    }}>
                      <span style={{ width: 16, height: 2, background: "var(--gold)", flexShrink: 0 }} />
                      {program.outcome}
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
