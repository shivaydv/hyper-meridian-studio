"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import config from "@/config.json";

export interface Project {
  id?: string;
  name: string;
  category: string;
  image: string;
  video?: string;
  year?: string;
  description?: string;
  liveUrl?: string;
  hasCaseStudy?: boolean;
  caseStudy?: any;
}

const PROJECTS: Project[] = config.selectedWork;

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {


    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Gentle Header Reveal
      if (headerTitleRef.current) {
        gsap.fromTo(
          headerTitleRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerTitleRef.current,
              start: "top 85%",
            },
          }
        );
      }
      
      // Entrance animation for the grid cards
      gsap.utils.toArray(".project-card").forEach((card: any) => {
        gsap.fromTo(card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });

      // Immersive Parallax Effect for Images
      gsap.utils.toArray(".img-parallax-inner").forEach((inner: any) => {
        gsap.fromTo(inner, 
          { yPercent: -15 }, // Start slightly pulled up
          {
            yPercent: 15, // Slide down as you scroll
            ease: "none",
            scrollTrigger: {
              trigger: inner.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2, // Smooth scrubbing
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="work" 
      style={{ 
        backgroundColor: "var(--color-white)", // Clean white background
        color: "var(--color-black)",
        position: "relative",
      }}
    >
      <div className="container" style={{ padding: "clamp(60px, 10vw, 120px) clamp(24px, 4vw, 80px)", maxWidth: "1440px", margin: "0 auto" }}>
        
        {/* Minimal Editorial Header */}
        <div style={{ display: "flex", flexDirection: "column", marginBottom: "80px" }}>
          <span style={{ 
            fontFamily: "var(--font-body)", 
            fontWeight: 700, 
            fontSize: "0.85rem", 
            letterSpacing: "0.04em", 
            color: "var(--color-red)",
            marginBottom: 16
          }}>
            ( SELECTED WORK )
          </span>

          <h2 
            ref={headerTitleRef}
            style={{ 
              fontFamily: "var(--font-heading)", 
              fontSize: "clamp(1.6rem, 3vw, 2.5rem)", 
              fontWeight: 500, 
              margin: 0, 
              color: "var(--color-black)", 
              lineHeight: 1.15, 
              letterSpacing: "-0.02em",
              willChange: "transform, opacity",
              maxWidth: "600px",
            }}
          >
            A selection of our recent projects.
          </h2>
        </div>

        {/* ── CLEAN 2-COLUMN GRID ── */}
        <div 
          className="project-grid" 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(2, 1fr)", // Strict 2 columns
            columnGap: "clamp(40px, 5vw, 60px)",
            rowGap: "100px", // Generous breathing room
          }}
        >
          {PROJECTS.map((project, index) => {
            // Subtle stagger effect: right column is pushed down slightly
            const isRightColumn = index % 2 !== 0;
            const targetUrl = project.hasCaseStudy
              ? `/work/${project.id}`
              : project.liveUrl || "#";

            const CardWrapper = project.hasCaseStudy ? Link : "a";
            const extraProps = project.hasCaseStudy
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" };

            return (
              <CardWrapper
                key={project.id}
                href={targetUrl}
                {...extraProps}
                className="project-card group cursor-pointer"
                style={{
                  marginTop: isRightColumn ? "80px" : "0px", // Stagger
                  display: "flex",
                  flexDirection: "column",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                {/* Image Frame with Aspect Ratio */}
                <div 
                  className="img-frame"
                  style={{
                    width: "100%",
                    aspectRatio: "4 / 3.2", // Very pleasing, slightly wide aspect ratio
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: "16px",
                    backgroundColor: "#f5f5f5",
                    marginBottom: "24px"
                  }}
                >
                  <div 
                    className="img-parallax-inner"
                    style={{
                      position: "absolute",
                      top: "-15%",
                      left: 0,
                      width: "100%",
                      height: "130%", // Crucial for parallax room
                      willChange: "transform"
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="card-image"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{
                        objectFit: "cover",
                        transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    />
                  </div>
                </div>

                {/* Typography (Outside the image for perfect legibility) */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                      <span 
                        style={{ 
                          fontFamily: "var(--font-body)",
                          fontSize: "0.85rem", 
                          color: "var(--color-red)",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.06em"
                        }}
                      >
                        {project.category}
                      </span>
                      <span style={{ fontSize: "0.8rem", color: "#999" }}>•</span>
                      <span style={{ fontSize: "0.85rem", color: "#666", fontFamily: "var(--font-body)", fontWeight: 500 }}>
                        {project.year}
                      </span>
                    </div>

                    <h3 
                      style={{ 
                        fontFamily: "var(--font-heading)",
                        fontSize: "clamp(1.5rem, 2vw, 2rem)", 
                        fontWeight: 500, 
                        margin: 0,
                        letterSpacing: "-0.01em"
                      }}
                    >
                      {project.name}
                    </h3>
                    
                    <p style={{ 
                      fontFamily: "var(--font-body)", 
                      fontSize: "0.95rem", 
                      color: "#666",
                      margin: 0,
                      lineHeight: 1.5,
                      maxWidth: "280px"
                    }}>
                      {project.description}
                    </p>
                  </div>

                  {/* Arrow CTA */}
                  <div 
                    className="arrow-btn"
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      border: "1px solid rgba(0,0,0,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .project-card:hover .card-image {
          transform: scale(1.06); 
        }
        .project-card:hover .arrow-btn {
          background-color: var(--color-black);
          color: var(--color-white);
          border-color: var(--color-black);
          transform: scale(1.1) rotate(-45deg);
        }

        /* Mobile overrides */
        @media (max-width: 1024px) {
          .project-grid {
            grid-template-columns: 1fr !important; /* Stack into 1 column on mobile */
            row-gap: 60px !important;
          }
          .project-card {
            margin-top: 0 !important; /* Remove stagger on mobile */
          }
          .img-frame {
            aspect-ratio: 4 / 3.5 !important;
          }
        }
      `}</style>
    </section>
  );
}
