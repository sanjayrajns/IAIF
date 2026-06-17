"use client";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { mission, aboutStory, coreValues, executionStrategy } from "@/data/content";

const valueIcons = {
  heart: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
  shield: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
  flag: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"/></svg>,
  star: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>,
  globe: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
};

export default function AboutContent() {
  const storyRef = useScrollReveal();
  const missionRef = useScrollReveal();
  const valuesRef = useScrollReveal();
  const strategyRef = useScrollReveal();

  return (
    <>
      {/* Page Hero */}
      <section
        style={{
          background: "var(--navy)",
          paddingTop: "10rem",
          paddingBottom: "var(--section-pad-y-sm)",
        }}
      >
        <div className="container">
          <p className="caption" style={{ color: "var(--gold)", marginBottom: "var(--space-3)" }}>About IAIF</p>
          <h1 style={{ color: "var(--white)", maxWidth: 700 }}>
            A Collective Built on Expertise, Driven by Purpose
          </h1>
        </div>
      </section>

      {/* Our Story */}
      <section className="section" id="story" ref={storyRef}>
        <div className="container">
          <div className="reveal" style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "var(--space-8)",
            alignItems: "center",
          }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
              gap: "var(--space-8)",
              alignItems: "center",
            }}>
              <div>
                <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-3)" }}>Our Story</p>
                <h2 style={{ marginBottom: "var(--space-4)" }}>Who We Are</h2>
                <p style={{ color: "var(--charcoal)", lineHeight: 1.7 }}>{aboutStory}</p>
              </div>
              <div style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                aspectRatio: "4/3",
                position: "relative",
              }}>
                <Image src="/images/hero-collaboration.png" alt="IAIF team collaborating" fill style={{ objectFit: "cover", filter: "saturate(0.9)" }} sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" id="mission" ref={missionRef} style={{ background: "var(--card-white)" }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "var(--space-8)",
          }}>
            <div className="reveal" style={{
              background: "var(--navy)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-8)",
              color: "var(--white)",
            }}>
              <p className="caption" style={{ color: "var(--gold)", marginBottom: "var(--space-3)" }}>Mission</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-body-lg)", fontWeight: 400, lineHeight: 1.5, color: "rgba(255,255,255,0.9)", maxWidth: "none" }}>
                {mission.mission}
              </p>
            </div>
            <div className="reveal reveal-delay-2" style={{
              background: "var(--ivory)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-8)",
              border: "1px solid var(--hairline)",
            }}>
              <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-3)" }}>Vision</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-body-lg)", fontWeight: 400, lineHeight: 1.5, color: "var(--navy)", maxWidth: "none" }}>
                {mission.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section" id="values" ref={valuesRef}>
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: "var(--space-8)" }}>
            <p className="caption" style={{ color: "var(--sage)", marginBottom: "var(--space-2)" }}>The IAIF Code</p>
            <h2>Our Core Values</h2>
          </div>
          <div className="stagger-children" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
            gap: "var(--space-4)",
          }}>
            {coreValues.map((value, i) => (
              <div key={i} className="reveal" style={{
                background: "var(--card-white)",
                border: "1px solid var(--hairline)",
                borderRadius: "var(--radius-md)",
                padding: "var(--space-5)",
                textAlign: "center",
                transition: "all var(--duration-normal) var(--ease-out)",
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%", background: "var(--navy-05)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto var(--space-3)", color: "var(--navy)",
                }}>
                  {valueIcons[value.icon]}
                </div>
                <h3 style={{ fontSize: "1.125rem", marginBottom: "var(--space-2)" }}>{value.title}</h3>
                <p style={{ fontSize: "var(--text-small)", color: "var(--charcoal)", opacity: 0.7, lineHeight: 1.5, margin: 0 }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Execution Strategy */}
      <section className="section" id="strategy" ref={strategyRef} style={{ background: "var(--ivory-dark)" }}>
        <div className="container">
          <div className="reveal" style={{ marginBottom: "var(--space-8)" }}>
            <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-2)" }}>How We Execute</p>
            <h2>Our Approach</h2>
          </div>
          <div className="stagger-children" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "var(--space-4)",
          }}>
            {executionStrategy.map((step, i) => (
              <div key={i} className="reveal" style={{
                display: "flex", gap: "var(--space-3)", alignItems: "flex-start",
                background: "var(--card-white)", padding: "var(--space-4)",
                borderRadius: "var(--radius-md)", border: "1px solid var(--hairline)",
              }}>
                <span style={{
                  fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 600,
                  color: "var(--gold)", lineHeight: 1, flexShrink: 0, width: 40,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 style={{ fontSize: "1.125rem", marginBottom: "var(--space-1)" }}>{step.title}</h3>
                  <p style={{ fontSize: "var(--text-small)", color: "var(--charcoal)", opacity: 0.7, lineHeight: 1.5, margin: 0 }}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
