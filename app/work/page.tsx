"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import SmoothScroll from "@/app/components/ui/SmoothScroll";
import ScrollToTop from "@/app/components/ui/ScrollToTop";
import { gsap } from "@/lib/gsap";
import config from "@/config.json";

interface Project {
  id: string;
  name: string;
  category: string;
  categories?: string[];
  image?: string;
  video?: string;
  year?: string;
  featured?: boolean;
  description?: string;
  liveUrl?: string;
  hasCaseStudy?: boolean;
}

const ALL_PROJECTS: Project[] = (((config as any).projects || (config as any).allProjects || (config as any).selectedWork || []) as Project[]);

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Extract unique categories: multi-project categories first, followed by single project categories
  const categories = useMemo(() => {
    const catCounts = new Map<string, number>();
    ALL_PROJECTS.forEach((p) => {
      const projectCats = p.categories && p.categories.length > 0 ? p.categories : [p.category];
      projectCats.forEach((c) => {
        catCounts.set(c, (catCounts.get(c) || 0) + 1);
      });
    });

    const multiProjectCats: string[] = [];
    const singleProjectCats: string[] = [];

    catCounts.forEach((count, cat) => {
      if (count > 1) {
        multiProjectCats.push(cat);
      } else {
        singleProjectCats.push(cat);
      }
    });

    // Multi-project categories sorted by count descending
    multiProjectCats.sort((a, b) => (catCounts.get(b) || 0) - (catCounts.get(a) || 0));

    return ["All", ...multiProjectCats, ...singleProjectCats];
  }, []);

  // Filter projects: a project is shown if the active category is included in its categories array
  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => {
      const projectCats = p.categories && p.categories.length > 0 ? p.categories : [p.category];
      return projectCats.includes(activeCategory);
    });
  }, [activeCategory]);

  const isFirstMount = useRef(true);

  // Silky cross-fade only when category filter changes (skipped on mount)
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.querySelectorAll(".work-card-anim"),
        { opacity: 0.2 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }
  }, [activeCategory]);

  return (
    <SmoothScroll>
      <ScrollToTop />
      <div 
        ref={containerRef}
        style={{ 
          minHeight: "100vh", 
          backgroundColor: "var(--color-white)", 
          color: "var(--color-black)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}
      >
        <Header />

        <main className="work-page-main" style={{ paddingTop: "clamp(130px, 18vh, 180px)", paddingBottom: "100px" }}>
          <div className="container" style={{ maxWidth: "1440px", margin: "0 auto", padding: "0 clamp(24px, 4vw, 80px)" }}>
            
            {/* ── EDITORIAL HEADER ── */}
            <div style={{ marginBottom: "60px", maxWidth: "880px" }}>
              <span 
                className="work-header-item"
                style={{ 
                  display: "inline-block",
                  fontFamily: "var(--font-body)", 
                  fontWeight: 700, 
                  fontSize: "0.85rem", 
                  letterSpacing: "0.06em", 
                  color: "var(--color-red)",
                  marginBottom: 16
                }}
              >
                ( ALL WORK & ARCHIVE )
              </span>

              <h1 
                className="work-header-item"
                style={{ 
                  fontFamily: "var(--font-heading)", 
                  fontSize: "clamp(2.4rem, 5vw, 4.5rem)", 
                  fontWeight: 600, 
                  margin: "0 0 20px 0", 
                  color: "var(--color-black)", 
                  lineHeight: 1.05, 
                  letterSpacing: "-0.03em"
                }}
              >
                Crafted for Ambitious Brands.
              </h1>

              <p 
                className="work-header-item"
                style={{ 
                  fontFamily: "var(--font-body)", 
                  fontSize: "clamp(1rem, 1.4vw, 1.25rem)", 
                  color: "#666", 
                  lineHeight: 1.6, 
                  margin: 0,
                  maxWidth: "680px"
                }}
              >
                A comprehensive archive of our e-commerce flagships, bespoke digital platforms, luxury hospitality experiences, and high-performance apps.
              </p>
            </div>

            {/* ── CATEGORY FILTER PILLS ── */}
            <div 
              className="work-header-item"
              style={{ 
                display: "flex", 
                flexWrap: "wrap", 
                gap: "10px", 
                marginBottom: "60px",
                alignItems: "center"
              }}
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                const count = cat === "All" 
                  ? ALL_PROJECTS.length 
                  : ALL_PROJECTS.filter((p) => {
                      const projectCats = p.categories && p.categories.length > 0 ? p.categories : [p.category];
                      return projectCats.includes(cat);
                    }).length;

                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    style={{
                      padding: "10px 20px",
                      borderRadius: "999px",
                      border: isActive ? "1px solid var(--color-black)" : "1px solid rgba(0,0,0,0.12)",
                      backgroundColor: isActive ? "var(--color-black)" : "transparent",
                      color: isActive ? "var(--color-white)" : "var(--color-black)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      letterSpacing: "0.03em",
                      transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px"
                    }}
                    className="filter-pill"
                  >
                    <span>{cat}</span>
                    <span 
                      style={{ 
                        fontSize: "0.7rem", 
                        opacity: isActive ? 0.7 : 0.4,
                        fontFamily: "var(--font-body)",
                        fontWeight: 500
                      }}
                    >
                      {count < 10 ? `0${count}` : count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ── ALL PROJECTS GRID ── */}
            <div 
              ref={gridRef}
              className="all-projects-grid"
              style={{ 
                display: "grid", 
                gridTemplateColumns: "repeat(2, 1fr)", 
                columnGap: "clamp(36px, 4vw, 56px)",
                rowGap: "80px", 
              }}
            >
              {filteredProjects.map((project, index) => {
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
                    className="work-card-anim group cursor-pointer"
                    style={{
                      marginTop: isRightColumn ? "50px" : "0px",
                      display: "flex",
                      flexDirection: "column",
                      textDecoration: "none",
                      color: "inherit",
                    }}
                  >
                    {/* Media Frame with Exact 16/9 Proportion */}
                    <div 
                      className="work-card-frame"
                      style={{
                        width: "100%",
                        aspectRatio: "16 / 9",
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "16px",
                        backgroundColor: "#0d0d0d",
                        border: "1px solid rgba(0, 0, 0, 0.08)",
                        boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.06)",
                        marginBottom: "20px",
                        transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease",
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
                          className="work-card-media"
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
                          className="work-card-media"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          style={{
                            objectFit: "contain",
                            objectPosition: "center",
                          }}
                        />
                      )}
                    </div>

                    {/* Metadata & Title */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                          <span 
                            style={{ 
                              fontFamily: "var(--font-body)",
                              fontSize: "0.82rem", 
                              color: "var(--color-red)",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.06em"
                            }}
                          >
                            {project.categories?.[0] || project.category}
                          </span>
                          <span style={{ fontSize: "0.75rem", color: "#999" }}>•</span>
                          <span style={{ fontSize: "0.82rem", color: "#666", fontFamily: "var(--font-body)", fontWeight: 500 }}>
                            {project.year}
                          </span>
                        </div>

                        <h2 
                          style={{ 
                            fontFamily: "var(--font-heading)",
                            fontSize: "clamp(1.4rem, 2vw, 1.85rem)", 
                            fontWeight: 500, 
                            margin: 0,
                            letterSpacing: "-0.01em"
                          }}
                        >
                          {project.name}
                        </h2>
                        
                        <p style={{ 
                          fontFamily: "var(--font-body)", 
                          fontSize: "0.92rem", 
                          color: "#666",
                          margin: 0,
                          lineHeight: 1.5,
                          maxWidth: "340px"
                        }}>
                          {project.description}
                        </p>
                      </div>

                      {/* Arrow CTA Button */}
                      <div 
                        className="arrow-btn"
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "50%",
                          border: "1px solid rgba(0,0,0,0.1)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                          flexShrink: 0,
                        }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </CardWrapper>
                );
              })}
            </div>

            {/* ── SUBTLE & MINIMAL COLLABORATION BLOCK ── */}
            <div 
              style={{ 
                marginTop: "100px",
                paddingTop: "50px",
                borderTop: "1px solid rgba(0, 0, 0, 0.08)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "24px",
              }}
            >
              <div style={{ maxWidth: "560px" }}>
                <span 
                  style={{ 
                    fontFamily: "var(--font-body)", 
                    fontSize: "0.78rem", 
                    fontWeight: 700, 
                    letterSpacing: "0.06em", 
                    color: "var(--color-red)",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: 8 
                  }}
                >
                  ( START A PROJECT )
                </span>
                <p 
                  style={{ 
                    fontFamily: "var(--font-heading)", 
                    fontSize: "clamp(1.35rem, 2.2vw, 1.85rem)", 
                    fontWeight: 500, 
                    letterSpacing: "-0.02em", 
                    margin: 0,
                    color: "var(--color-black)",
                    lineHeight: 1.25,
                  }}
                >
                  Have a vision for your next build? Let's create something exceptional together.
                </p>
              </div>

              <Link
                href="/contact"
                className="subtle-contact-pill"
                style={{
                  padding: "12px 28px",
                  borderRadius: "999px",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  flexShrink: 0,
                }}
              >
                <span>Let's Talk</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

          </div>
        </main>

        <Footer />
      </div>

      <style jsx>{`
        .work-page-main {
          animation: workFadeIn 0.35s ease-out forwards;
        }

        @keyframes workFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .filter-pill:hover {
          border-color: var(--color-black) !important;
          transform: translateY(-1px);
        }

        .work-card-anim {
          will-change: opacity;
        }

        .work-card-frame {
          transform: translateZ(0);
          -webkit-transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .work-card-anim:hover .work-card-frame {
          border-color: rgba(0, 0, 0, 0.22);
          box-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.12);
        }

        .work-card-anim:hover .arrow-btn {
          background-color: var(--color-black);
          color: var(--color-white);
          border-color: var(--color-black);
          transform: rotate(-45deg);
        }

        .subtle-contact-pill:hover {
          background-color: var(--color-red) !important;
          color: #ffffff !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(227, 6, 19, 0.28);
        }

        @media (max-width: 1024px) {
          .all-projects-grid {
            grid-template-columns: 1fr !important;
            row-gap: 50px !important;
          }
          .work-card-anim {
            margin-top: 0 !important;
          }
        }
      `}</style>
    </SmoothScroll>
  );
}
