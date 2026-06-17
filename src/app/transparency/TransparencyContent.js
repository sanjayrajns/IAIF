"use client";
import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { reports, faq } from "@/data/content";

function AccordionItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      borderBottom: "1px solid var(--hairline)", padding: "var(--space-3) 0",
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between",
          gap: "var(--space-3)", background: "none", border: "none", cursor: "pointer",
          textAlign: "left", padding: 0,
        }}
        aria-expanded={open}
      >
        <span style={{
          fontFamily: "var(--font-display)", fontSize: "var(--text-body-lg)",
          fontWeight: 500, color: "var(--navy)", lineHeight: 1.3,
        }}>
          {question}
        </span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="1.5"
          style={{ flexShrink: 0, transition: "transform var(--duration-fast) var(--ease-out)", transform: open ? "rotate(180deg)" : "rotate(0)" }}>
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div style={{
        maxHeight: open ? 500 : 0, overflow: "hidden",
        transition: "max-height var(--duration-normal) var(--ease-out)",
      }}>
        <p style={{
          fontSize: "var(--text-body)", color: "var(--charcoal)", opacity: 0.75,
          lineHeight: 1.6, paddingTop: "var(--space-3)", maxWidth: 650,
        }}>
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function TransparencyContent() {
  const reportsRef = useScrollReveal();
  const faqRef = useScrollReveal();

  return (
    <>
      <section style={{ background: "var(--navy)", paddingTop: "10rem", paddingBottom: "var(--section-pad-y-sm)" }}>
        <div className="container">
          <p className="caption" style={{ color: "var(--gold)", marginBottom: "var(--space-3)" }}>Transparency</p>
          <h1 style={{ color: "var(--white)", maxWidth: 700 }}>Governance & Accountability</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "var(--space-3)", maxWidth: 600 }}>
            We believe in complete transparency. Explore our reports, financials, and governance policies.
          </p>
        </div>
      </section>

      {/* Annual Reports */}
      <section className="section" id="reports" ref={reportsRef}>
        <div className="container">
          <div className="reveal" style={{ marginBottom: "var(--space-8)" }}>
            <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-2)" }}>Annual Reports</p>
            <h2>Reports & Publications</h2>
          </div>
          <div className="stagger-children" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
            gap: "var(--space-4)",
          }}>
            {reports.map((r, i) => (
              <article key={i} className="reveal card" style={{ padding: "var(--space-5)", display: "flex", flexDirection: "column" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: "var(--radius-md)",
                  background: "var(--navy-05)", display: "flex", alignItems: "center",
                  justifyContent: "center", marginBottom: "var(--space-3)", color: "var(--navy)",
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="tag tag-terracotta" style={{ alignSelf: "flex-start", marginBottom: "var(--space-2)" }}>{r.type}</span>
                <h3 style={{ fontSize: "1.125rem", marginBottom: "var(--space-2)", color: "var(--navy)" }}>{r.title}</h3>
                <p style={{ fontSize: "var(--text-small)", color: "var(--charcoal)", opacity: 0.7, lineHeight: 1.5, flex: 1 }}>
                  {r.excerpt}
                </p>
                <div style={{ marginTop: "var(--space-3)", paddingTop: "var(--space-3)", borderTop: "1px solid var(--hairline)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "var(--text-caption)", color: "var(--charcoal)", opacity: 0.4 }}>{r.date}</span>
                  <span style={{ fontSize: "var(--text-caption)", fontWeight: 600, color: "var(--terracotta)", cursor: "pointer" }}>Download PDF →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Funding Philosophy */}
      <section className="section-sm" style={{ background: "var(--card-white)" }}>
        <div className="container">
          <div style={{
            background: "var(--ivory)", border: "1px solid var(--hairline)",
            borderRadius: "var(--radius-lg)", padding: "var(--space-8)", maxWidth: 800, margin: "0 auto",
          }}>
            <p className="caption" style={{ color: "var(--sage)", marginBottom: "var(--space-3)" }}>Funding Philosophy</p>
            <h3 style={{ marginBottom: "var(--space-4)" }}>Ethical & Transparent Funding</h3>
            <p style={{ lineHeight: 1.7, color: "var(--charcoal)" }}>
              We explore multiple funding avenues including industry/company CSR funds, NGO partnerships, well-wishers, and government agencies. All funds received are without any self-interests or strings attached — governed only by ethics, integrity, and compliance in both mobilization and utilization. Every rupee is directed towards activities that serve students, faculty, and institutions.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq" ref={faqRef}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="reveal" style={{ marginBottom: "var(--space-8)", textAlign: "center" }}>
            <p className="caption" style={{ color: "var(--terracotta)", marginBottom: "var(--space-2)" }}>FAQ</p>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="reveal">
            {faq.map((item, i) => (
              <AccordionItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
