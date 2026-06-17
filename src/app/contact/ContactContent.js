"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { siteConfig } from "@/data/content";

export default function ContactContent() {
  const formRef = useScrollReveal();
  const infoRef = useScrollReveal();

  return (
    <>
      <section style={{ background: "var(--navy)", paddingTop: "10rem", paddingBottom: "var(--section-pad-y-sm)" }}>
        <div className="container">
          <p className="caption" style={{ color: "var(--gold)", marginBottom: "var(--space-3)" }}>Contact Us</p>
          <h1 style={{ color: "var(--white)", maxWidth: 700 }}>We&apos;re Here to Connect</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "var(--space-3)", maxWidth: 600 }}>
            Reach out to us with any questions, partnership proposals, or to learn more about how you can contribute.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))", gap: "var(--space-8)",
          }}>
            {/* Form */}
            <div ref={formRef} className="reveal" style={{
              background: "var(--card-white)", borderRadius: "var(--radius-md)", padding: "var(--space-6)",
              border: "1px solid var(--hairline)"
            }}>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "var(--space-4)" }}>Send a Message</h2>
              <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                <div>
                  <label htmlFor="name" style={{ display: "block", marginBottom: "var(--space-1)", fontWeight: 500 }}>Name</label>
                  <input type="text" id="name" className="input" placeholder="Your name" required />
                </div>
                <div>
                  <label htmlFor="email" style={{ display: "block", marginBottom: "var(--space-1)", fontWeight: 500 }}>Email</label>
                  <input type="email" id="email" className="input" placeholder="Your email" required />
                </div>
                <div>
                  <label htmlFor="subject" style={{ display: "block", marginBottom: "var(--space-1)", fontWeight: 500 }}>Subject</label>
                  <input type="text" id="subject" className="input" placeholder="Subject" required />
                </div>
                <div>
                  <label htmlFor="message" style={{ display: "block", marginBottom: "var(--space-1)", fontWeight: 500 }}>Message</label>
                  <textarea id="message" className="input" placeholder="How can we help?" required style={{ minHeight: 120 }}></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ marginTop: "var(--space-2)" }}>Send Message</button>
              </form>
            </div>

            {/* Info */}
            <div ref={infoRef} className="reveal reveal-delay-2" style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
              <div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>Headquarters</h3>
                <address style={{ fontStyle: "normal", color: "var(--charcoal)", opacity: 0.8, lineHeight: 1.6 }}>
                  {siteConfig.address.line1}<br />
                  {siteConfig.address.line2}<br />
                  {siteConfig.address.line3}
                </address>
              </div>
              
              <div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>Direct Contact</h3>
                <p style={{ color: "var(--charcoal)", opacity: 0.8, marginBottom: "var(--space-1)" }}>
                  <strong>Email:</strong> <a href={`mailto:${siteConfig.contact.email}`} style={{ color: "var(--navy)" }}>{siteConfig.contact.email}</a>
                </p>
                <p style={{ color: "var(--charcoal)", opacity: 0.8 }}>
                  <strong>Phone:</strong> <a href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, '')}`} style={{ color: "var(--navy)" }}>{siteConfig.contact.phone}</a>
                </p>
              </div>

              <div>
                 <h3 style={{ fontSize: "1.25rem", marginBottom: "var(--space-2)" }}>Follow Us</h3>
                 <div style={{ display: "flex", gap: "var(--space-2)" }}>
                    {Object.entries(siteConfig.social).map(([key, url]) => (
                      <a key={key} href={url} target="_blank" rel="noopener noreferrer" style={{
                        display: "inline-flex", padding: "0.5rem 1rem", border: "1px solid var(--hairline)",
                        borderRadius: "var(--radius-sm)", textTransform: "capitalize", fontSize: "var(--text-small)",
                        color: "var(--navy)", textDecoration: "none", transition: "all var(--duration-fast) var(--ease-out)"
                      }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--navy)"; e.currentTarget.style.background = "var(--navy-05)"}} onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--hairline)"; e.currentTarget.style.background = "transparent"}}>
                        {key}
                      </a>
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
