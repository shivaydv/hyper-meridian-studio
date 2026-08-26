"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsTouch(isCoarse || prefersReduced);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1, // very fast follow
      ease: "power2.out",
    });
  }, []);

  useEffect(() => {
    if (isTouch) return;

    // Show cursor on first move
    const handleFirstMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.set(cursorRef.current, { x: e.clientX, y: e.clientY, opacity: 1 });
      }
      document.removeEventListener("mousemove", handleFirstMove);
      document.addEventListener("mousemove", handleMouseMove);
    };

    document.addEventListener("mousemove", handleFirstMove);

    return () => {
      document.removeEventListener("mousemove", handleFirstMove);
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isTouch, handleMouseMove]);

  if (isTouch) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 8,
        height: 8,
        borderRadius: "50%",
        backgroundColor: "var(--color-red)",
        pointerEvents: "none",
        zIndex: 9999,
        transform: "translate(-50%, -50%)",
        opacity: 0, // start hidden
        willChange: "transform, opacity",
      }}
    />
  );
}
