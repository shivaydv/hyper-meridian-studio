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
  categories?: string[];
  image: string;
  video?: string;
  year?: string;
  description?: string;
  liveUrl?: string;
  hasCaseStudy?: boolean;
  caseStudy?: any;
}

const rawProjects = (((config as any).projects || (config as any).allProjects || (config as any).selectedWork || []) as Project[]);
const PROJECTS: Project[] = rawProjects.filter((p: any) => p.featured);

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
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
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
        scrollMarginTop: "90px",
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
            rowGap: "90px", // Generous breathing room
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
                  marginTop: isRightColumn ? "60px" : "0px", // Stagger
                  display: "flex",
                  flexDirection: "column",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                {/* Image / Video Frame with Exact 16/9 Proportion Matching Screenshots */}
                <div 
                  className="img-frame"
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 9", // Exact match to 16:9 website screenshots
                    position: "relative",
                    overflow: "hidden",
                    borderRadius: "16px",
                    backgroundColor: "#0d0d0d",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    boxShadow: "0 8px 24px -8px rgba(0, 0, 0, 0.05)",
                    marginBottom: "24px",
                    transition: "border-color 0.35s ease, box-shadow 0.35s ease",
                    willChange: "border-color, box-shadow",
                  }}
                >
                  {project.video ? (
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      // @ts-ignore
                      defaultMuted
                      playsInline
                      preload="auto"
                      poster={project.image || undefined}
                      className="card-image"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        objectPosition: "center",
                        display: "block",
                      }}
                    />
                  ) : (
                    <Image
                      src={project.image || "/projects/amar mahal.png"}
                      alt={project.name}
                      fill
                      unoptimized
                      className="card-image"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{
                        objectFit: "contain",
                        objectPosition: "center",
                      }}
                    />
                  )}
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
                        {project.categories?.[0] || project.category}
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
                      maxWidth: "340px"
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
                      transition: "background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                      flexShrink: 0,
                      willChange: "transform, background-color",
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

        {/* ── SUBTLE & MINIMAL VIEW ALL PROJECTS LINK ── */}
        <div 
          style={{ 
            display: "flex", 
            justifyContent: "center", 
            marginTop: "70px",
            textAlign: "center"
          }}
        >
          <Link
            href="/work"
            className="explore-subtle-link group"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "12px 28px",
              borderRadius: "999px",
              fontFamily: "var(--font-body)",
              fontSize: "0.78rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
            }}
          >
            <span>Explore All Projects ({String(rawProjects.length).padStart(2, "0")})</span>
            <span 
              className="arrow-icon"
              style={{ 
                display: "inline-flex",
                transition: "transform 0.25s ease" 
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .project-card:hover .img-frame {
          border-color: rgba(0, 0, 0, 0.22);
          box-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.12);
        }
        .project-card:hover .arrow-btn {
          background-color: var(--color-black);
          color: var(--color-white);
          border-color: var(--color-black);
          transform: rotate(-45deg);
        }

        .explore-subtle-link:hover {
          background-color: var(--color-red) !important;
          border-color: var(--color-red) !important;
          color: #ffffff !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(227, 6, 19, 0.28) !important;
        }
        .explore-subtle-link:hover .arrow-icon {
          transform: translateX(4px);
        }

        .project-card {
          will-change: transform, opacity;
        }

        .img-frame {
          transform: translateZ(0);
          -webkit-transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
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
            aspect-ratio: 16 / 9 !important;
          }
        }
      `}</style>
    </section>
  );
}
