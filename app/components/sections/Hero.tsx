"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import config from "@/config.json";

// Cinematic high-quality design assets loaded dynamically from config
const CAROUSEL_IMAGES = config.hero.carouselImages;

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isCarouselActive, setIsCarouselActive] = useState(false);

  // Entrance animations on page load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          setIsCarouselActive(true);
        },
      });

      // Animate text content seamlessly without FOUC
      tl.to(
        ".hero-anim-item",
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, delay: 0.1 }
      );

      // Animate carousel revealing from bottom
      tl.to(
        carouselRef.current,
        { y: 0, opacity: 1, duration: 0.5 },
        "-=0.3"
      );

      // Stagger entrance animation for individual carousel cards
      const items = containerRef.current?.querySelectorAll(".carousel-item");
      if (items && items.length > 0) {
        tl.to(
          items,
          { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" },
          "-=0.3"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "var(--color-white)",
        color: "var(--color-black)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "clamp(120px, 18vh, 180px)",
        backgroundImage: `
          linear-gradient(to right, rgba(0, 0, 0, 0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 0, 0, 0.035) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px, 80px 80px",
      }}
    >
      {/* ── CENTRAL HERO CONTENT (Minimal & Premium) ── */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-[800px] text-center flex flex-col items-center px-6 antialiased"
      >
        {/* Premium Status Pill Badge */}
        <div className="mb-6 status-badge-container hero-anim-item">
          <div className="inline-flex items-center gap-2 px-3 py-1 cursor-default opacity-60 status-badge">
            <div className="relative w-2 h-2 flex items-center justify-center">
              {/* Outer pulsing ring */}
              <span className="absolute w-full h-full rounded-full bg-emerald-500 opacity-40 animate-ping" />
              {/* Inner solid dot */}
              <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
            </div>
            <span className="font-sans text-xs font-medium text-zinc-600">
              {config.hero.badgeText}
            </span>
          </div>
        </div>

        {/* Clean, Refined Headline */}
        <h1
          className="hero-headline hero-anim-item font-heading text-4xl sm:text-6xl md:text-7xl font-medium leading-none tracking-tight text-[var(--color-black)] mb-7 max-w-[900px]"
        >
          We build <span className="text-[var(--color-red)]">brands</span>, not just websites.
        </h1>

        {/* Subhead Description */}
        <p
          className="hero-subhead hero-anim-item font-sans text-base sm:text-lg md:text-xl leading-relaxed tracking-tight text-zinc-600 mb-10 max-w-[600px] font-normal"
        >
          {config.hero.subhead}
        </p>

        {/* CTA Buttons (Compact & Minimal) */}
        <div className="hero-cta-container hero-anim-item flex items-center gap-3.5 flex-wrap justify-center">
          {/* Black Pill Primary Button */}
          <a
            href={config.calLink}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-pill-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full no-underline font-sans text-xs font-medium shadow-sm"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span>Book a call</span>
          </a>

          {/* Secondary Light Pill Button */}
          <a
            href="#work"
            className="secondary-pill-btn inline-flex items-center px-5 py-2.5 rounded-full bg-transparent text-zinc-900 no-underline font-sans text-xs font-medium transition-colors duration-300 hover:text-black"
          >
            <span>View work</span>
          </a>
        </div>
      </div>

      {/* ── BOTTOM IMAGE CAROUSEL ── */}
      <div
        ref={carouselRef}
        className="carousel-wrapper-anim"
        style={{
          marginTop: "auto",
          width: "100%",
          paddingTop: "60px",
          paddingBottom: "40px",
          position: "relative",
          zIndex: 1,
          /* Add a white gradient backdrop to seamlessly hide the grid lines behind the carousel */
          background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 15%, rgba(255,255,255,1) 100%)",
        }}
      >
        <div 
          className={`carousel-track ${isCarouselActive ? "is-playing" : ""}`} 
          style={{ 
            display: "flex", 
            width: "max-content"
          }}
        >
          {/* Two identical groups to calculate exact 50% translation without jitter */}
          {[0, 1].map((groupIndex) => (
            <div 
              key={groupIndex}
              className="carousel-group"
              aria-hidden={groupIndex === 1}
              style={{ display: "flex", gap: "24px", paddingRight: "24px" }}
            >
              {CAROUSEL_IMAGES.map((src, index) => (
                <div
                  key={index}
                  className="carousel-item"
                  style={{
                    position: "relative",
                    width: "clamp(220px, 50vw, 380px)",
                    aspectRatio: "4 / 3",
                    borderRadius: "10px",
                    overflow: "hidden",
                    flexShrink: 0,
                    border: "1px solid rgba(0, 0, 0, 0.03)",
                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.02)",
                    backgroundColor: "rgb(247,247,247)",
                    padding: "12px",
                  }}
                >
                  <div 
                    style={{
                      position: "relative", 
                      width: "100%", 
                      height: "100%",
                      borderRadius: "6px",
                      overflow: "hidden",
                    }}
                    className="carousel-inner-img"
                  >
                    <Image
                      src={src}
                      alt={`Portfolio showcase ${index}`}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 500px, 900px"
                      style={{ objectFit: "contain" }}
                      priority={index < 3 && groupIndex === 0}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── MINIMAL STYLES & CAROUSEL ANIMATIONS ── */}
      <style jsx global>{`
        .hero-anim-item {
          opacity: 0;
          transform: translateY(25px);
          will-change: opacity, transform;
        }

        .carousel-wrapper-anim {
          opacity: 0;
          transform: translateY(40px);
          will-change: opacity, transform;
        }

        .carousel-item {
          opacity: 0;
          transform: translateY(30px) scale(0.95);
          will-change: opacity, transform;
        }

        .status-badge:hover {
          opacity: 0.8;
        }

        @keyframes ping {
          75%, 100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }

        .primary-pill-btn:hover {
          background-color: var(--color-red) !important;
          border-color: var(--color-red) !important;
          color: #ffffff !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(227, 6, 19, 0.28) !important;
        }

        .secondary-pill-btn:hover {
          color: var(--color-red) !important;
        }

        .carousel-track {
          animation: marquee 35s linear infinite;
          animation-play-state: paused;
        }

        .carousel-track.is-playing {
          animation-play-state: running;
        }

        /* Mobile overrides */
        @media (max-width: 1024px) {
          .carousel-track {
            animation: marquee 18s linear infinite;
          }
          .carousel-group {
            gap: 14px !important;
            padding-right: 14px !important;
          }
          .carousel-item {
            padding: 8px !important;
            border-radius: 10px !important;
          }
          .primary-pill-btn, .secondary-pill-btn {
            padding: 14px 24px !important;
            font-size: 0.85rem !important;
            width: 100%;
            justify-content: center;
          }
          .hero-cta-container {
            flex-direction: column;
            width: 100%;
            gap: 12px !important;
          }
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            /* Exactly 50% translation of the dual-group track to perfectly loop without jitter */
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
