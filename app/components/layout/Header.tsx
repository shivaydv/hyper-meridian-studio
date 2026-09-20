"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Logo from "../ui/Logo";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Our Works", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "About Studio", href: "/#about" },
];

export default function Header() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [heroFinished, setHeroFinished] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Shrink smoothly right as the Hero section finishes (around 60% of screen height)
      const threshold = window.innerHeight * 0.2;
      setHeroFinished(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      const hash = href.replace("/", ""); // e.g. "#services"
      const isHomePage = typeof window !== "undefined" && window.location.pathname === "/";

      if (isHomePage) {
        e.preventDefault();
        const target = document.querySelector(hash);
        if (target) {
          if ((window as any).__lenis) {
            (window as any).__lenis.scrollTo(target, { offset: -40, duration: 1.2 });
          } else {
            const top = target.getBoundingClientRect().top + window.scrollY - 40;
            window.scrollTo({ top, behavior: "smooth" });
          }
          window.history.pushState(null, "", hash);
        }
        setMenuOpen(false);
      } else {
        setMenuOpen(false);
      }
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <>
      <div
        className="header-wrapper"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 100,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          paddingTop: heroFinished ? 16 : 0,
          transition: "padding-top 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <header
          ref={headerRef}
          className={`mobile-header-pill ${menuOpen ? "is-menu-open" : ""}`}
          style={{
            pointerEvents: "auto",
            display: "flex",
            flexDirection: menuOpen ? "column" : "row",
            alignItems: menuOpen ? "stretch" : "center",
            justifyContent: "space-between",
            padding: heroFinished ? "8px 14px 8px 20px" : "24px clamp(24px, 4vw, 80px)",
            width: heroFinished ? "88%" : "100%",
            maxWidth: heroFinished ? 760 : "100%",

            // ── Glassmorphism (Triggers smoothly after Hero section) ──
            backgroundColor: heroFinished ? "rgba(255, 255, 255, 0.75)" : "rgba(255, 255, 255, 0)",
            backdropFilter: heroFinished ? "blur(20px) saturate(180%)" : "none",
            WebkitBackdropFilter: heroFinished ? "blur(20px) saturate(180%)" : "none",
            border: heroFinished
              ? "1px solid rgba(0, 0, 0, 0.12)"
              : "1px solid transparent",
            borderRadius: heroFinished ? 50 : 0,
            boxShadow: heroFinished
              ? "0 8px 32px rgba(0, 0, 0, 0.06)"
              : "none",

            transition: "all 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
            boxSizing: "border-box",
            opacity: 1,
            transform: "none",
            willChange: "transform, opacity, width, max-width, padding, background-color",
          }}
        >
          <div className="header-main-row" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            {/* Logo */}
            <Link
              href="/"
              style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}
              onClick={() => setMenuOpen(false)}
            >
              <Logo size={heroFinished ? 20 : 24} className="header-logo-icon" color="#000" />
              <span
                className="brand-title"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: heroFinished ? "0.8rem" : "0.88rem",
                  color: "var(--color-black)",
                  letterSpacing: "-0.02em",
                  transition: "font-size 0.5s ease",
                }}
              >
                HYPER MERIDIAN
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav style={{ display: "flex", alignItems: "center", gap: heroFinished ? 18 : 24 }} className="desktop-nav">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="nav-link"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: heroFinished ? "0.68rem" : "0.72rem",
                    fontWeight: 600,
                    color: "var(--color-black)",
                    textDecoration: "none",
                    opacity: 0.8,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    transition: "all 0.5s ease",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="btn-primary header-cta-btn"
                style={{
                  padding: heroFinished ? "8px 18px" : "10px 22px",
                  fontSize: heroFinished ? "0.68rem" : "0.72rem",
                  fontWeight: 600,
                  borderRadius: 40,
                  textDecoration: "none",
                  marginLeft: 4,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  boxShadow: "none",
                }}
              >
                Let's Talk
              </Link>
            </nav>

            {/* Mobile 2-line menu button */}
            <button
              className={`mobile-menu-btn ${menuOpen ? "open" : ""}`}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="line line-1" />
              <span className="line line-2" />
            </button>
          </div>

          {/* Mobile Dropdown Navigation (Sliding down from the pill) */}
          <div className={`mobile-nav-container ${menuOpen ? "open" : ""}`}>
            <nav className="mobile-nav-links">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mobile-nav-divider" />
              <Link
                href="/contact"
                className="btn-primary mobile-cta-btn"
                onClick={() => setMenuOpen(false)}
              >
                Let's Talk
              </Link>
            </nav>
          </div>
        </header>
      </div>

      <style jsx>{`
        /* Mobile specific overrides */
        .mobile-menu-btn {
          display: none;
        }
        .mobile-nav-container {
          display: none;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }

          .header-wrapper {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            padding-top: 16px !important;
            box-sizing: border-box !important;
          }

          .mobile-header-pill {
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            justify-content: flex-start !important;
            width: calc(100% - 32px) !important;
            max-width: 450px !important;
            padding: 10px 16px 10px 20px !important;
            margin: 0 auto !important;
            background-color: rgba(255, 255, 255, 0.90) !important;
            backdrop-filter: blur(32px) saturate(200%) !important;
            -webkit-backdrop-filter: blur(32px) saturate(200%) !important;
            border: 1px solid rgba(0, 0, 0, 0.12) !important;
            border-radius: 28px !important;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08) !important;
            transition: padding 0.35s cubic-bezier(0.22, 1, 0.36, 1),
              background-color 0.35s ease !important;
            box-sizing: border-box !important;
          }

          .mobile-header-pill.is-menu-open {
            border-radius: 28px !important;
            padding: 14px 20px 20px 20px !important;
            background-color: rgba(255, 255, 255, 0.96) !important;
          }

          .header-main-row {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            width: 100% !important;
          }

          :global(.header-logo-icon) {
            width: 22px !important;
            height: 17.7px !important;
            min-width: 22px !important;
            min-height: 17.7px !important;
            flex-shrink: 0 !important;
            transition: none !important;
          }

          :global(.brand-title) {
            font-size: 0.84rem !important;
            letter-spacing: -0.02em !important;
            font-weight: 700 !important;
            transition: none !important;
          }

          /* Sleek Minimal 2-line Menu Button with Absolute Center Animation */
          .mobile-menu-btn {
            position: relative !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            width: 36px !important;
            height: 36px !important;
            background: rgba(0, 0, 0, 0.05);
            border: none;
            border-radius: 50%;
            cursor: pointer;
            padding: 0;
            transition: background-color 0.2s ease;
            flex-shrink: 0;
            overflow: hidden !important;
          }

          .mobile-menu-btn:active {
            background: rgba(0, 0, 0, 0.12);
          }

          .line {
            position: absolute !important;
            top: 50% !important;
            left: 50% !important;
            width: 16px !important;
            height: 1.8px !important;
            background-color: var(--color-black, #000) !important;
            border-radius: 2px !important;
            transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1) !important;
          }

          .line-1 {
            transform: translate(-50%, -50%) translateY(-3.5px) !important;
          }

          .line-2 {
            transform: translate(-50%, -50%) translateY(3.5px) !important;
          }

          .mobile-menu-btn.open .line-1 {
            transform: translate(-50%, -50%) rotate(45deg) !important;
          }

          .mobile-menu-btn.open .line-2 {
            transform: translate(-50%, -50%) rotate(-45deg) !important;
          }

          /* Sliding Mobile Nav Container */
          .mobile-nav-container {
            display: block;
            max-height: 0;
            opacity: 0;
            overflow: hidden;
            transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.35s ease,
              margin-top 0.35s ease;
            margin-top: 0;
          }

          .mobile-nav-container.open {
            max-height: 300px;
            opacity: 1;
            margin-top: 14px;
            border-top: 1px solid rgba(0, 0, 0, 0.08);
            padding-top: 14px;
          }

          .mobile-nav-links {
            display: flex;
            flex-direction: column;
            gap: 10px;
            padding: 4px 2px;
          }

          .mobile-nav-link {
            font-family: var(--font-body);
            font-size: 0.9rem;
            font-weight: 600;
            color: var(--color-black);
            text-decoration: none;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 10px 14px;
            border-radius: 10px;
            transition: background-color 0.2s ease, opacity 0.2s ease;
          }

          .mobile-nav-link:active {
            background-color: rgba(0, 0, 0, 0.05);
            opacity: 0.8;
          }

          .mobile-nav-divider {
            width: 100%;
            height: 1px;
            background-color: rgba(0, 0, 0, 0.08);
            margin: 6px 0 6px 0;
          }

          .mobile-cta-btn {
            margin-top: 4px;
            padding: 10px 22px !important;
            font-size: 0.74rem !important;
            font-weight: 600 !important;
            border-radius: 40px !important;
            background-color: var(--color-black) !important;
            color: var(--color-white) !important;
            text-decoration: none !important;
            text-transform: uppercase !important;
            letter-spacing: 0.06em !important;
            text-align: center !important;
            display: inline-block !important;
            align-self: flex-start !important;
            margin-left: 4px !important;
            transition: all 0.25s ease !important;
          }

          .header-cta-btn:hover,
          .mobile-cta-btn:hover {
            background-color: var(--color-red) !important;
            border-color: var(--color-red) !important;
            color: var(--color-white) !important;
            transform: translateY(-2px) !important;
            box-shadow: 0 4px 16px rgba(227, 6, 19, 0.28) !important;
          }
        }

        .header-cta-btn:hover {
          background-color: var(--color-red) !important;
          border-color: var(--color-red) !important;
          color: var(--color-white) !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(227, 6, 19, 0.28);
        }
      `}</style>
    </>
  );
}
