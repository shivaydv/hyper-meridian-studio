"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Link from "next/link";
import config from "@/config.json";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Entrance animation for footer text when footer starts revealing
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#footer",
          start: "top 75%", // triggers when footer enters 25% into viewport
          once: true,
        }
      });

      if (textRef.current) {
        tl.fromTo(textRef.current, 
          { y: 35, opacity: 0, rotateX: 5 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.6, ease: "power2.out" }
        );
      }

      if (btnRef.current) {
        tl.fromTo(btnRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          "-=0.4"
        );
      }

      if (linksRef.current) {
        const columns = linksRef.current.children;
        tl.fromTo(columns,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
          "-=0.4"
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="footer"
      ref={footerRef}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "var(--color-white)",
        overflow: "hidden",
      }}
    >
      {/* Top Banner Area with Image */}
      <div style={{
        position: "relative",
        width: "100%",
        height: "50vh",
        minHeight: "400px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
      }}>
        {/* Background Image - Absolute positioned behind text */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: "url('/assets/footer-dunes.png')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          zIndex: 0,
        }} />

        {/* Top Blend Gradient (fades from white to transparent to blend with the site) */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "20%",
          background: "linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)",
          zIndex: 1,
        }} />

        {/* Bottom Blend Gradient (fades to white for the links area) */}
        <div style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "40%",
          background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)",
          zIndex: 1,
        }} />

        <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: 720 }}>
          <h2 
            ref={textRef}
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              fontWeight: 400,
              lineHeight: 1.2,
              color: "var(--color-black)",
              marginBottom: 32,
              paddingBottom: "8px",
              letterSpacing: "-0.02em"
            }}
          >
            Got an idea worth building?
          </h2>
          <Link ref={btnRef as any} href="/contact" className="footer-btn">
            <span>Start Your Project <svg style={{ marginLeft: 8 }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg></span>
          </Link>
        </div>
      </div>

      {/* Bottom Links Area - Pure White */}
      <div 
        className="footer-bottom-area"
        style={{
          position: "relative",
          zIndex: 10,
          backgroundColor: "#ffffff",
          padding: "80px clamp(24px, 5vw, 120px) 60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 60
        }}
      >
        
        {/* Left Side: Brand & Copyright */}
        <div className="footer-brand-section" style={{ maxWidth: 320 }}>
          <div style={{ marginBottom: 20 }}>
            <span style={{ 
              fontFamily: "var(--font-heading)", 
              fontWeight: 800, 
              fontSize: "1.1rem", 
              color: "var(--color-black)",
              letterSpacing: "-0.03em" 
            }}>
              Hyper Meridian Studio
            </span>
          </div>
          <p style={{ 
            fontFamily: "var(--font-body)", 
            fontSize: "0.85rem", 
            color: "#666", 
            lineHeight: 1.65,
            marginBottom: 16,
            paddingBottom: "4px"
          }}>
            Creative design & engineering studio building high-performance websites, e-commerce stores, custom software, and digital marketing growth engines.
          </p>
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.8rem",
            color: "#666",
            marginBottom: 20,
          }}>
            Author:{" "}
            <a 
              href="https://linkedin.com/in/shivaydv" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: "var(--color-black)", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              Shiva Yadav
            </a>
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <p style={{ 
              fontFamily: "var(--font-body)", 
              fontSize: "0.75rem", 
              color: "#888",
              paddingBottom: "4px" 
            }}>
              © {new Date().getFullYear()} Hyper Meridian Studio. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "#666",
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: 0,
                transition: "color 0.2s ease"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#000")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
            >
              <span>Back to Top</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Side: Links Grid */}
        <div ref={linksRef} className="footer-links-grid">
          
          {/* Column 1: Company */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "0.82rem", fontWeight: 700, color: "rgba(0,0,0,0.4)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>Company</h4>
            <Link href="/#about" className="footer-link">About Studio</Link>
            <Link href="/work" className="footer-link">Case Studies</Link>
            <Link href="/blog" className="footer-link">Blogs</Link>
            <Link href="/contact" className="footer-link">Contact Us</Link>
          </div>

          {/* Column 2: Socials */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "0.82rem", fontWeight: 700, color: "rgba(0,0,0,0.4)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>Socials</h4>
            <a href="https://linkedin.com/in/shivaydv" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
            <a href="https://x.com/shivay1256" target="_blank" rel="noopener noreferrer" className="footer-link">Twitter / X</a>
            <a href="https://github.com/shivaydv" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
            <a href={config.socials.instagram} target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a>
          </div>

          {/* Column 3: Legal */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "0.82rem", fontWeight: 700, color: "rgba(0,0,0,0.4)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>Legal</h4>
            <Link href="/privacy-policy" className="footer-link">Privacy Policy</Link>
            <Link href="/terms-of-service" className="footer-link">Terms of Service</Link>
          </div>

        </div>

      </div>

      <style jsx>{`
        .footer-links-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(30px, 5vw, 80px);
        }

        @media (max-width: 1024px) {
          .footer-bottom-area {
            flex-direction: column-reverse; /* Reorder so columns come first */
          }
          .footer-links-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            width: 100%;
          }
        }
      `}</style>
    </footer>
  );
}
