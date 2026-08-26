"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function Marquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const track = marqueeRef.current?.querySelector(".marquee-track") as HTMLElement;
      if (!track) return;

      const tween = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: 20,
        repeat: -1,
      });

      // Velocity-based speed on scroll: targeting the GSAP tween object
      ScrollTrigger.create({
        trigger: marqueeRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity()) / 1000;
          gsap.to(tween, { timeScale: 1 + velocity * 0.5, duration: 0.3 });
        },
      });
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  const items = [
    "Branding",
    "Websites",
    "E-Commerce",
    "Digital Experiences",
    "Motion",
    "Development",
  ];

  return (
    <div
      ref={marqueeRef}
      style={{
        overflow: "hidden",
        padding: "clamp(24px, 3vw, 40px) 0",
        borderTop: "1px solid rgba(0,0,0,0.06)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
        backgroundColor: "var(--color-white)",
      }}
    >
      <div className="marquee-track" style={{ display: "flex", width: "max-content", gap: 0 }}>
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "var(--color-black)",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: "clamp(24px, 3vw, 48px)",
              paddingRight: "clamp(24px, 3vw, 48px)",
            }}
          >
            {item}
            <span
              style={{
                width: 8,
                height: 8,
                backgroundColor: "var(--color-red)",
                display: "inline-block",
                flexShrink: 0,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
