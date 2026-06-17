"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { getInvolved } from "@/data/content";

const segmentIcons = {
  volunteer: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
  partner: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>,
  student: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 14l9-5-9-5-9 5 9 5z"/><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>,
  corporate: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
};

export default function GetInvolvedContent() {
  const sectionRef = useScrollReveal();

  return (
    <>
      <section style={{ background: "var(--navy)", paddingTop: "10rem", paddingBottom: "var(--section-pad-y-sm)" }}>
        <div className="container">
          <p className="caption" style={{ color: "var(--gold)", marginBottom: "var(--space-3)" }}>Get Involved</p>
          <h1 style={{ color: "var(--white)", maxWidth: 700 }}>Join the Movement</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "var(--space-3)", maxWidth: 600 }}>
            Whether you are a student eager to learn, an educator looking to innovate, or an industry leader wanting to give back — IAIF is your platform.
          </p>
        </div>
      </section>

      <section className="section" ref={sectionRef}>
        <div className="container">
          <div className="stagger-children" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "var(--space-4)",
          }}>
            {getInvolved.map((segment) => (
              <article
                key={segment.id}
                id={segment.id}
                className="reveal"
                style={{
                  background: "var(--card-white)",
                  border: "1px solid var(--hairline)",
                  borderRadius: "var(--radius-md)",
                  padding: "var(--space-6)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-4)",
                  transition: "all var(--duration-normal) var(--ease-out)",
                }}
              >
                <div style={{
                  width: 64, height: 64, borderRadius: "var(--radius-md)",
                  background: "var(--navy-05)", display: "flex", alignItems: "center",
                  justifyContent: "center", color: "var(--navy)",
                }}>
                  {segmentIcons[segment.id]}
                </div>
                <h3 style={{ fontSize: "var(--text-h3)" }}>{segment.title}</h3>
                <p style={{
                  fontSize: "var(--text-body)", color: "var(--charcoal)", opacity: 0.7,
                  lineHeight: 1.6, flex: 1,
                }}>
                  {segment.description}
                </p>
                <button className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
                  {segment.cta}
                </button>
              </article>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="reveal" style={{
            marginTop: "var(--space-10)",
            background: "var(--navy)",
            borderRadius: "var(--radius-lg)",
            padding: "var(--space-8)",
            textAlign: "center",
          }}>
            <h2 style={{ color: "var(--white)", marginBottom: "var(--space-3)" }}>
              Together, Let&apos;s Build a Future That Is Proudly Bharat
            </h2>
            <p style={{
              color: "rgba(255,255,255,0.6)", maxWidth: 500, margin: "0 auto var(--space-5)",
            }}>
              Technically advanced, ethically sound, and globally competitive.
            </p>
            <button className="btn btn-primary" style={{ background: "var(--gold)", color: "var(--navy)", borderColor: "var(--gold)" }}>
              Start Your Journey
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
