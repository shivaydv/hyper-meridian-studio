"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const bentoGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {


    const ctx = gsap.context(() => {

      // Entrance animation for section header
      gsap.fromTo(
        ".section-header-block",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".section-header-block", start: "top 85%" } }
      );

      // Entrance animation for bento items
      gsap.fromTo(
        ".bento-item",
        { y: 40, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: ".bento-grid", start: "top 80%" } }
      );
      
      // Abstract geometric rotation in Bento 4
      gsap.to(".geo-shape", {
        rotate: 360,
        duration: 25,
        repeat: -1,
        ease: "none"
      });

      // Globe rotation in Bento 3
      gsap.to(".globe-svg", {
        rotate: 360,
        duration: 50,
        repeat: -1,
        ease: "none"
      });
      
      // Line graph animation in Bento 5
      gsap.to(".graph-line", {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.inOut",
        scrollTrigger: { trigger: ".bento-5", start: "top 85%" }
      });
      gsap.fromTo(".graph-area", { opacity: 0 }, {
        opacity: 1,
        duration: 2,
        ease: "power2.inOut",
        scrollTrigger: { trigger: ".bento-5", start: "top 85%" }
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" style={{ padding: "clamp(60px, 10vw, 140px) 0", backgroundColor: "var(--color-white)", color: "var(--color-black)", scrollMarginTop: "90px" }}>
      <div className="container" style={{ padding: "0 clamp(24px, 4vw, 80px)", maxWidth: "1440px", margin: "0 auto" }}>
        
        {/* ── SECTION HEADER BLOCK ── */}
        <div className="section-header-block" style={{ marginBottom: "clamp(24px, 4vw, 44px)" }}>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              fontSize: "0.95rem",
              color: "var(--color-red)",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              display: "inline-block",
              marginBottom: "12px",
            }}
          >
            ( ABOUT STUDIO )
          </span>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              margin: 0,
              color: "var(--color-black)",
              lineHeight: 1.15,
            }}
          >
            Our Philosophy & Approach
          </h2>
        </div>

        {/* ── MINIMALIST 6-CARD BENTO GRID ── */}
        <div ref={bentoGridRef} className="bento-grid" style={{ width: "100%", gap: "20px" }}>
          
          {/* Bento 1: Philosophy Core (2x2) */}
          <div className="bento-item bento-1 hover-lift" style={{ 
            backgroundColor: "#111111", 
            color: "white",
            borderRadius: "20px", 
            padding: "clamp(32px, 4vw, 56px)", 
            display: "flex", 
            flexDirection: "column", 
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{ position: "absolute", top: "-50%", right: "-20%", width: "100%", height: "200%", background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 60%)", pointerEvents: "none" }} />
            
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ opacity: 0.5, marginBottom: 40 }}>
              <path d="M12 2L2 12l10 10 10-10L12 2z" />
            </svg>
            
            <div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)", fontWeight: 500, marginBottom: 24, lineHeight: 1.2, letterSpacing: "-0.02em" }}>
                How can we bring your vision to life?
              </h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", opacity: 0.6, marginBottom: 0, lineHeight: 1.7, maxWidth: "500px", fontWeight: 400 }}>
                We don't just build websites; we architect digital systems. By fusing brand strategy, minimal aesthetics, and scalable technology, we create experiences that command attention.
              </p>
            </div>
          </div>

          {/* Bento 2: Vertical Engineering Abstract (1x2) */}
          <div className="bento-item bento-2" style={{ 
            position: "relative", 
            borderRadius: "20px", 
            overflow: "hidden", 
            backgroundColor: "#F4F5F6",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "32px",
            border: "1px solid rgba(0,0,0,0.03)"
          }}>
            <div style={{
              position: "absolute",
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              zIndex: 0
            }} />
            
            <div className="radar-dot-container" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1 }}>
              <div className="pulse-ring" style={{ width: 48, height: 48, border: "1px solid rgba(0,0,0,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                <div style={{ width: 8, height: 8, backgroundColor: "var(--color-red)", borderRadius: "50%" }} />
              </div>
            </div>
            
            <div style={{ position: "relative", zIndex: 1 }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", fontWeight: 600, margin: "0 0 12px 0", letterSpacing: "-0.02em", lineHeight: 1.2, color: "var(--color-black)" }}>
                Engineering<br/>Aesthetics
              </h3>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", opacity: 0.7, margin: 0, lineHeight: 1.5 }}>
                Building robust, scalable architectures that look as beautiful in code as they do on screen.
              </p>
            </div>
          </div>

          {/* Bento 3: Global Reach (1x1) */}
          <div className="bento-item bento-3 hover-scale" style={{ 
            backgroundColor: "var(--color-red)", 
            borderRadius: "20px", 
            padding: "32px", 
            display: "flex", 
            flexDirection: "column", 
            justifyContent: "space-between", 
            color: "white",
            cursor: "crosshair",
            position: "relative",
            overflow: "hidden"
          }}>
            {/* Ambient Globe Graphic Pattern */}
            <svg
              width="200"
              height="200"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="globe-svg"
              style={{
                position: "absolute",
                right: "-30px",
                bottom: "-30px",
                opacity: 0.22,
                pointerEvents: "none",
                color: "#FFFFFF",
                transformOrigin: "center center"
              }}
            >
              {/* Globe Outer Rings */}
              <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
              
              {/* Latitudes & Longitudes */}
              <line x1="28" y1="100" x2="172" y2="100" stroke="currentColor" strokeWidth="1" opacity="0.6" />
              <line x1="100" y1="28" x2="100" y2="172" stroke="currentColor" strokeWidth="1" opacity="0.6" />
              <path d="M 38,62 Q 100,82 162,62" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.7" />
              <path d="M 38,138 Q 100,118 162,138" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.7" />
              <ellipse cx="100" cy="100" rx="48" ry="72" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.8" />
              <ellipse cx="100" cy="100" rx="24" ry="72" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="3 3" opacity="0.6" />
              
              {/* Connection Arcs & Nodes */}
              <path d="M 60,125 Q 100,80 148,70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" fill="none" opacity="0.9" />
              <circle cx="60" cy="125" r="3" fill="currentColor" />
              <circle cx="148" cy="70" r="3" fill="currentColor" />
              <circle cx="100" cy="40" r="2.5" fill="currentColor" />
              <circle cx="152" cy="115" r="2.5" fill="currentColor" />
            </svg>

            <span style={{ fontSize: "1.5rem", fontWeight: 600, fontFamily: "var(--font-heading)", lineHeight: 1.1, letterSpacing: "-0.02em", position: "relative", zIndex: 1 }}>Global<br/>Reach</span>
            <span style={{ fontSize: "0.85rem", opacity: 0.9, fontFamily: "var(--font-body)", fontWeight: 500, lineHeight: 1.4, position: "relative", zIndex: 1 }}>Partnering with<br/>clients worldwide.</span>
          </div>

          {/* Bento 4: Precision Spinner (1x1) */}
          <div className="bento-item bento-4" style={{ 
            position: "relative", 
            borderRadius: "20px", 
            overflow: "hidden", 
            backgroundColor: "#F9FAFB",
            border: "1px solid rgba(0,0,0,0.04)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <div className="geo-shape" style={{ position: "relative", width: 80, height: 80 }}>
              <div style={{ position: "absolute", inset: 0, border: "1px dashed rgba(0,0,0,0.2)", borderRadius: "50%" }} />
              <div style={{ position: "absolute", top: "50%", left: "20%", right: "20%", height: 1, backgroundColor: "var(--color-black)", transform: "translateY(-50%)" }} />
              <div style={{ position: "absolute", left: "50%", top: "20%", bottom: "20%", width: 1, backgroundColor: "var(--color-black)", transform: "translateX(-50%)" }} />
            </div>
            <div style={{ position: "absolute", bottom: 20, left: 20 }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "rgba(0,0,0,0.4)" }}>Precision</span>
            </div>
          </div>

          {/* Bento 5: Performance Graph (2x1) */}
          <div className="bento-item bento-5" style={{ 
            position: "relative", 
            borderRadius: "20px", 
            overflow: "hidden", 
            backgroundColor: "#F4F5F6",
            border: "1px solid rgba(0,0,0,0.03)",
            padding: "32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", fontWeight: 600, letterSpacing: "-0.02em" }}>Performance Driven</span>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 700, color: "var(--color-red)", backgroundColor: "rgba(255,90,38,0.1)", padding: "4px 10px", borderRadius: 20 }}>+120%</span>
            </div>
            
            {/* Minimal SVG Area Graph */}
            <div style={{ width: "100%", height: "60px", position: "relative", marginTop: 20 }}>
              <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 200 60" style={{ overflow: "visible" }}>
                <defs>
                  <linearGradient id="redFade" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-red)" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="var(--color-red)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="graph-area" d="M0,60 L0,50 Q20,50 40,40 T80,30 T120,40 T160,15 T200,5 L200,60 Z" fill="url(#redFade)" />
                <path className="graph-line" d="M0,50 Q20,50 40,40 T80,30 T120,40 T160,15 T200,5" fill="none" stroke="var(--color-red)" strokeWidth="2" strokeDasharray="300" strokeDashoffset="300" />
              </svg>
            </div>
          </div>

          {/* Bento 6: Process (2x1) */}
          <div className="bento-item bento-6" style={{ 
            backgroundColor: "#ffffff", 
            border: "1px solid rgba(0,0,0,0.06)",
            borderRadius: "20px", 
            padding: "32px", 
            display: "flex", 
            flexDirection: "column",
          }}>
            <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-red)", marginBottom: 24 }}>Our Process</span>
            
            <div className="process-steps" style={{ display: "flex", justifyContent: "space-between", gap: 20, flex: 1, alignItems: "flex-end" }}>
              <div className="process-step" style={{ flex: 1 }}>
                <span style={{ display: "block", fontSize: "1.5rem", fontFamily: "var(--font-heading)", fontWeight: 300, color: "rgba(0,0,0,0.15)", marginBottom: 8 }}>01</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, fontFamily: "var(--font-body)", lineHeight: 1.2 }}>Discover & Strategy</span>
              </div>
              <div className="process-divider" style={{ width: 1, height: "80%", backgroundColor: "rgba(0,0,0,0.06)" }} />
              <div className="process-step" style={{ flex: 1 }}>
                <span style={{ display: "block", fontSize: "1.5rem", fontFamily: "var(--font-heading)", fontWeight: 300, color: "rgba(0,0,0,0.15)", marginBottom: 8 }}>02</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, fontFamily: "var(--font-body)", lineHeight: 1.2 }}>Wireframe & Prototype</span>
              </div>
              <div className="process-divider" style={{ width: 1, height: "80%", backgroundColor: "rgba(0,0,0,0.06)" }} />
              <div className="process-step" style={{ flex: 1 }}>
                <span style={{ display: "block", fontSize: "1.5rem", fontFamily: "var(--font-heading)", fontWeight: 300, color: "rgba(0,0,0,0.15)", marginBottom: 8 }}>03</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, fontFamily: "var(--font-body)", lineHeight: 1.2 }}>Ship & Launch</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Styled-JSX for Bento Grid CSS & Micro-interactions */}
      <style jsx>{`
        .bento-grid {
          display: grid;
          grid-template-columns: 1fr;
          grid-auto-rows: auto; /* changed from 240px to auto so content is never cut off */
        }
        
        .bento-item {
          min-height: 240px; /* retain minimum height */
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        /* Micro-interactions */
        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.06);
        }
        
        .hover-scale:hover {
          transform: scale(1.02);
          box-shadow: 0 12px 30px rgba(255, 90, 38, 0.15);
        }
        
        .pulse-ring::before {
          content: '';
          position: absolute;
          inset: -6px;
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% { transform: scale(0.9); opacity: 1; }
          100% { transform: scale(1.8); opacity: 0; }
        }

        @media (max-width: 1024px) {
          .radar-dot-container {
            position: absolute !important;
            top: 24px !important;
            right: 24px !important;
            flex: none !important;
          }
          .bento-2 {
            justify-content: flex-end !important;
          }
          .process-steps {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 24px !important;
            margin-top: 16px;
          }
          .process-divider {
            display: none !important;
          }
          .bento-1 h3 {
            font-size: 1.8rem !important;
          }
          .bento-item {
            height: auto !important;
            min-height: 240px !important;
          }
        }

        @media (min-width: 768px) {
          .bento-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .bento-1 { grid-column: span 2; grid-row: span 2; }
          .bento-2 { grid-column: span 1; grid-row: span 2; }
          .bento-3 { grid-column: span 1; grid-row: span 1; }
          .bento-4 { grid-column: span 1; grid-row: span 1; }
          .bento-5 { grid-column: span 2; grid-row: span 1; }
          .bento-6 { grid-column: span 2; grid-row: span 1; }
        }
        @media (min-width: 1024px) {
          .bento-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
