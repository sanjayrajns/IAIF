"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { navigation, siteConfig } from "@/data/content";
import styles from "./Header.module.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`} id="site-header" onMouseLeave={() => setActiveMenu(null)}>
      <div className={styles.headerInner}>
        {/* Logo */}
        <Link href="/" className={styles.logo} aria-label="IAIF Home" onMouseEnter={() => setActiveMenu(null)}>
          <div className={styles.logoMark}>IA</div>
          <div className={styles.logoText}>
            <span className={styles.logoName}>{siteConfig.name}</span>
            <span className={styles.logoTagline}>Industry ∙ Academia</span>
          </div>
        </Link>

        {/* Nav Container */}
        <div className={styles.navContainer}>
          {/* Top Bar */}
          <div className={styles.topBar}>
            <span className={styles.getInvolvedLabel}>Get involved</span>
            <div className={styles.topLinks}>
              <Link href="/get-involved#volunteer" className={styles.topLink}>
                Volunteer <span className={styles.arrowUpRight}>↗</span>
              </Link>
              <Link href="/partner" className={styles.topLink}>
                Partner with us <span className={styles.arrowUpRight}>↗</span>
              </Link>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className={styles.bottomBar}>
            <nav className={styles.desktopNav} aria-label="Main navigation">
              {navigation.map((item) => (
                <div 
                  key={item.label} 
                  className={styles.navItem} 
                  onMouseEnter={() => setActiveMenu(item.label)}
                >
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>

                  {/* Mega Menu */}
                  <div className={`${styles.megaMenu} ${activeMenu === item.label ? styles.active : ""}`}>
                    <div className={styles.megaMenuLeft}>
                      <h2 className={styles.megaMenuTitle}>{item.label}</h2>
                      <p className={styles.megaMenuDesc}>{item.description}</p>
                      <Link href={item.href} className={styles.megaMenuArrowBtn} aria-label={`Go to ${item.label}`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                    <div className={styles.megaMenuRight}>
                      {item.submenu.map((sub) => (
                        <Link key={sub.label} href={sub.href} className={styles.megaMenuLink} onClick={() => setActiveMenu(null)}>
                          {sub.label}
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </nav>

            <div className={styles.actions}>
              <button className={styles.searchBtn} aria-label="Search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              
              <button
                className={`${styles.mobileToggle} ${mobileOpen ? styles.open : ""}`}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                id="mobile-menu-toggle"
              >
                <span className={styles.toggleBar} />
                <span className={styles.toggleBar} />
                <span className={styles.toggleBar} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ""}`}
        aria-hidden={!mobileOpen}
      >
        <ul className={styles.mobileNavList}>
          {navigation.map((item) => (
            <li key={item.label} className={styles.mobileNavItem}>
              <Link
                href={item.href}
                className={styles.mobileNavLink}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              <ul className={styles.mobileSubList}>
                {item.submenu.map((sub) => (
                  <li key={sub.label}>
                    <Link
                      href={sub.href}
                      className={styles.mobileSubLink}
                      onClick={() => setMobileOpen(false)}
                    >
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className={styles.mobileDonate}>
          <Link
            href="/get-involved"
            className="btn btn-primary"
            onClick={() => setMobileOpen(false)}
          >
            Join the Movement
          </Link>
        </div>
      </div>
    </header>
  );
}
