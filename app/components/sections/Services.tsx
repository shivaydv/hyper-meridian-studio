"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import config from "@/config.json";

const SERVICES = config.services;

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberWrapperRef = useRef<HTMLDivElement>(null);
  const titleWrapperRef = useRef<HTMLDivElement>(null);
  const descWrapperRef = useRef<HTMLDivElement>(null);
  const imageStackRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  // Ensure activeIndex is reset to 0 whenever navigating directly to #services
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#services") {
        setActiveIndex(0);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  // Setup ScrollTrigger for each service row
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin/guarantee activeIndex is 0 when entering the services section from top
      if (sectionRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 10%",
          onEnter: () => setActiveIndex(0),
          onEnterBack: () => setActiveIndex(0),
        });
      }

      const rows = sectionRef.current?.querySelectorAll(".service-scroll-row");
      rows?.forEach((row, idx) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 42%",
          end: "bottom 42%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        // Beautiful staggered entrance animation for each row's content
        const animItems = row.querySelectorAll(".anim-item");
        if (animItems.length > 0) {
          gsap.fromTo(animItems,
            { y: 25, opacity: 0 },
            { 
              y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "power2.out",
              scrollTrigger: { trigger: row, start: "top 85%" }
            }
          );
        }
      });

      // Refresh ScrollTrigger after DOM setup
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Entrance animation when activeIndex changes
  useEffect(() => {
    const numEl = numberWrapperRef.current?.querySelector(".roll-content");
    const titleEl = titleWrapperRef.current?.querySelector(".roll-content");
    const descEl = descWrapperRef.current?.querySelector(".roll-content");

    if (numEl && titleEl && descEl) {
      gsap.killTweensOf([numEl, titleEl, descEl]);
      gsap.fromTo(
        [numEl, titleEl, descEl],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: "power2.out" }
      );
    }
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{
        padding: "clamp(60px, 10vw, 120px) 0 clamp(80px, 12vw, 160px) 0",
        backgroundColor: "var(--color-white)",
        color: "var(--color-black)",
        boxSizing: "border-box",
        scrollMarginTop: "90px",
      }}
    >
      <div
        className="container"
        style={{
          padding: "0 clamp(24px, 4vw, 80px)",
          maxWidth: "1440px",
          margin: "0 auto",
        }}
      >
        {/* Main 2-Column Split: Left Sticky Pinned Panel + Right Scrollable Rows */}
        <div className="services-grid">
          {/* ── LEFT COLUMN: PINNED TO TOP ── */}
          <div className="services-left">
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: "0.95rem",
                color: "var(--color-red)",
                marginBottom: "24px",
                letterSpacing: "0.02em",
              }}
            >
              ( WHAT WE DO )
            </span>

            {/* Odometer Number Roll Mask Container */}
            <div
              ref={numberWrapperRef}
              style={{
                position: "relative",
                height: "clamp(6.5rem, 12vw, 10rem)",
                overflow: "hidden",
                marginBottom: "16px",
                perspective: "800px",
                paddingBottom: "8px",
              }}
            >
              <div
                className="roll-content"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(6rem, 12vw, 10rem)",
                  fontWeight: 800,
                  lineHeight: 0.9,
                  letterSpacing: "-0.04em",
                  color: "var(--color-black)",
                  transformOrigin: "center center",
                  willChange: "transform, opacity",
                }}
              >
                {SERVICES[activeIndex].number}
              </div>
            </div>

            {/* Title Roll Mask Container */}
            <div
              ref={titleWrapperRef}
              style={{
                position: "relative",
                minHeight: "clamp(3.5rem, 5.5vw, 5rem)",
                overflow: "hidden",
                marginBottom: "16px",
                perspective: "800px",
                paddingBottom: "12px",
              }}
            >
              <h3
                className="roll-content"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.8rem, 3.4vw, 3rem)",
                  fontWeight: 800,
                  lineHeight: 1.2,
                  letterSpacing: "-0.04em",
                  margin: 0,
                  paddingBottom: "8px",
                  transformOrigin: "center center",
                  willChange: "transform, opacity",
                }}
              >
                {SERVICES[activeIndex].title}
              </h3>
            </div>

            {/* Summary Description Roll Mask Container */}
            <div
              ref={descWrapperRef}
              style={{
                position: "relative",
                minHeight: "90px",
                overflow: "hidden",
                perspective: "800px",
                marginBottom: "24px",
                paddingBottom: "8px",
              }}
            >
              <p
                className="roll-content"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.98rem",
                  lineHeight: 1.6,
                  opacity: 0.75,
                  maxWidth: 420,
                  margin: 0,
                  paddingBottom: "8px",
                  transformOrigin: "center center",
                  willChange: "transform, opacity",
                }}
              >
                {SERVICES[activeIndex].desc}
              </p>
            </div>

            {/* ── Unclipped Floating Showcase Image Stack ── */}
            {/* <div
              ref={imageStackRef}
              style={{
                position: "relative",
                width: "100%",
                height: "230px",
                marginTop: "12px",
                perspective: "1000px",
              }}
            >
              {SERVICES[activeIndex].images.map((imgUrl, i) => (
                <div
                  key={`${activeIndex}-${i}`}
                  className="floating-img"
                  style={{
                    position: "absolute",
                    top: i === 0 ? 0 : 20,
                    left: i === 0 ? 0 : "38%",
                    width: i === 0 ? "55%" : "50%",
                    height: "170px",
                    borderRadius: "14px",
                    overflow: "hidden",
                    boxShadow: "0 14px 36px rgba(0, 0, 0, 0.12)",
                    transform: i === 0 ? "rotate(-6deg)" : "rotate(5deg)",
                    zIndex: i === 0 ? 2 : 1,
                    border: "2px solid #ffffff",
                    backgroundColor: "#f4f4f4",
                    willChange: "transform, opacity",
                  }}
                >
                  <Image
                    src={imgUrl}
                    alt={`${SERVICES[activeIndex].title} preview visual`}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    style={{
                      objectFit: "cover",
                    }}
                  />
                </div>
              ))}
            </div> */}
          </div>

          {/* ── RIGHT COLUMN: SCROLLABLE SERVICE ROWS ── */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {SERVICES.map((service, index) => (
              <div
                key={index}
                className="service-scroll-row"
                style={{
                  borderTop: "1px solid rgba(0,0,0,0.12)",
                  paddingTop: 60,
                  paddingBottom: 80,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div className="mobile-service-number anim-item">
                  <span style={{ 
                    fontFamily: "var(--font-heading)", 
                    fontSize: "3.5rem", 
                    fontWeight: 800, 
                    color: "rgba(0,0,0,0.06)", 
                    letterSpacing: "-0.04em", 
                    lineHeight: 1,
                    display: "block",
                    marginBottom: 16
                  }}>
                    {service.number.length === 1 ? `0${service.number}` : service.number}
                  </span>
                </div>

                <h3
                  className="anim-item"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                    fontWeight: 500,
                    margin: "0 0 20px 0",
                    lineHeight: 1.2,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {service.title}
                </h3>

                <p
                  className="anim-item"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                    opacity: 0.5,
                    maxWidth: 500,
                    margin: "0 0 40px 0",
                  }}
                >
                  {service.desc}
                </p>

                {/* Deliverables List */}
                <div className="anim-item" style={{ display: "flex", flexDirection: "column" }}>
                  {service.items.map((item, i) => (
                    <div
                      key={i}
                      className="deliverable-item"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "16px 0",
                        borderBottom: "1px solid rgba(0,0,0,0.03)",
                        fontFamily: "var(--font-body)",
                        fontWeight: 400,
                        fontSize: "0.85rem",
                        color: "var(--color-black)",
                      }}
                    >
                      <span className="deliverable-text">{item}</span>
                      <svg className="deliverable-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .services-grid {
          display: grid;
          grid-template-columns: 1.1fr 1.7fr;
          gap: clamp(40px, 6vw, 100px);
          align-items: start;
        }
        .services-left {
          position: sticky;
          top: 140px;
          display: flex;
          flex-direction: column;
          perspective: 1200px;
        }
        
        .deliverable-item {
          transition: opacity 0.5s ease;
          cursor: default;
          opacity: 0.6;
        }
        .deliverable-icon {
          opacity: 0;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          transform: translateX(-10px);
        }
        .deliverable-item:hover {
          opacity: 1;
        }
        .deliverable-item:hover .deliverable-icon {
          opacity: 1;
          color: var(--color-black);
          transform: translateX(0);
        }

        .mobile-service-number {
          display: none;
        }

        /* Mobile overrides */
        @media (max-width: 900px) {
          .services-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .services-left {
            display: none !important;
          }
          .mobile-service-number {
            display: block !important;
          }
          .service-scroll-row {
            padding-top: 40px !important;
            padding-bottom: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
