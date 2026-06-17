"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { stakeholders } from "@/data/content";

const icons = {
  students: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 14l9-5-9-5-9 5 9 5z" />
      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      <path d="M12 14l9-5-9-5-9 5 9 5zM12 14v6.5" />
    </svg>
  ),
  institutions: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  experts: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
};

export default function StakeholderValue() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      id="stakeholder-value"
      aria-label="Stakeholder value"
      style={{
        background: "var(--ivory-dark)",
        padding: "var(--section-pad-y) 0",
      }}
    >
      <div className="container">
        <div className="reveal" style={{ textAlign: "center", marginBottom: "var(--space-8)" }}>
          <p className="caption" style={{ color: "var(--sage)", marginBottom: "var(--space-2)" }}>
            The Stakeholder Advantage
          </p>
          <h2>Who We Serve</h2>
        </div>

        <div
          className="stagger-children"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "var(--space-4)",
          }}
        >
          {Object.entries(stakeholders).map(([key, group]) => (
            <div
              key={key}
              className="reveal"
              style={{
                background: "var(--card-white)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--hairline)",
                padding: "var(--space-6)",
                transition: "all var(--duration-normal) var(--ease-out)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-3)",
                  marginBottom: "var(--space-5)",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "var(--radius-md)",
                    background: "var(--navy-05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--navy)",
                    flexShrink: 0,
                  }}
                >
                  {icons[key]}
                </div>
                <h3 style={{ fontSize: "var(--text-h3)", margin: 0 }}>
                  {group.title}
                </h3>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "var(--space-4)",
                }}
              >
                {group.benefits.map((benefit, i) => (
                  <div key={i}>
                    <h4
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "var(--text-body)",
                        fontWeight: 600,
                        color: "var(--navy)",
                        marginBottom: "var(--space-1)",
                      }}
                    >
                      {benefit.title}
                    </h4>
                    <p
                      style={{
                        fontSize: "var(--text-small)",
                        color: "var(--charcoal)",
                        opacity: 0.7,
                        lineHeight: 1.5,
                        margin: 0,
                      }}
                    >
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (min-width: 768px) {
          .stagger-children {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
