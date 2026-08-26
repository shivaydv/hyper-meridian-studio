"use client";

import { useEffect, useRef, useState } from "react";
import Header from "../components/layout/Header";
import { gsap } from "@/lib/gsap";
import config from "@/config.json";

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const STUDIO_GMAIL = config.email;
  const SCHEDULE_LINK = config.calLink;

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".animate-item", { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "power3.out",
        delay: 0.1 
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(STUDIO_GMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ backgroundColor: "var(--color-white)", minHeight: "100vh", color: "var(--color-black)", display: "flex", flexDirection: "column" }}>
      <Header />

      <main 
        ref={containerRef}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "140px 24px 80px",
          maxWidth: "680px",
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* Subtle Tag */}
        <span
          className="animate-item"
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 700,
            fontSize: "0.8rem",
            letterSpacing: "0.06em",
            color: "var(--color-red)",
            marginBottom: 16,
            display: "inline-block",
            opacity: 0,
            transform: "translateY(20px)"
          }}
        >
          ( CONTACT )
        </span>

        {/* Minimal Headline */}
        <h1
          className="animate-item"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "var(--color-black)",
            margin: "0 0 16px 0",
            opacity: 0,
            transform: "translateY(20px)"
          }}
        >
          Schedule a Meeting
        </h1>

        {/* Concise Description */}
        <p
          className="animate-item"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.95rem",
            lineHeight: 1.6,
            color: "#666666",
            margin: "0 0 40px 0",
            maxWidth: "480px",
            opacity: 0,
            transform: "translateY(20px)"
          }}
        >
          Pick a time for a 15-minute discovery call or send us a mail directly.
        </p>

        {/* 2 Buttons (Top/Bottom Stacked) */}
        <div
          className="animate-item"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            width: "100%",
            maxWidth: "380px",
            opacity: 0,
            transform: "translateY(20px)"
          }}
        >
          {/* Top Button: Schedule a Meeting */}
          <a
            href={SCHEDULE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn-main"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              padding: "14px 24px",
              backgroundColor: "var(--color-black)",
              color: "#ffffff",
              borderRadius: 40,
              textDecoration: "none",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "0.9rem",
              transition: "all 0.25s ease",
              boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Schedule a Meeting →
          </a>

          {/* Bottom Button: Send Us a Mail */}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${STUDIO_GMAIL}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn-sub"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              padding: "14px 24px",
              backgroundColor: "#f5f5f7",
              color: "var(--color-black)",
              borderRadius: 40,
              textDecoration: "none",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "0.9rem",
              border: "1px solid rgba(0,0,0,0.06)",
              transition: "all 0.25s ease",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Send Us a Mail
          </a>

          {/* Plain Text Email Address + Small Copy Icon Logo (No button style) Below */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 12 }}>
            <a
              href={`mailto:${STUDIO_GMAIL}`}
              className="email-text-link"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.85rem",
                color: "#666666",
                textDecoration: "none",
                fontWeight: 500,
                transition: "color 0.2s ease",
              }}
            >
              {STUDIO_GMAIL}
            </a>

            <button
              onClick={handleCopy}
              title="Copy email address"
              style={{
                background: "none",
                border: "none",
                padding: "2px 4px",
                cursor: "pointer",
                color: copied ? "var(--color-red)" : "#888888",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "color 0.2s ease",
              }}
            >
              {copied ? (
                <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--color-red)" }}>✓ Copied</span>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </main>

      {/* Hover Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .contact-btn-main:hover {
          background-color: var(--color-red) !important;
          transform: translateY(-2px);
        }
        .contact-btn-sub:hover {
          background-color: #eaeaea !important;
          transform: translateY(-2px);
        }
        .email-text-link:hover {
          color: var(--color-black) !important;
          text-decoration: underline !important;
        }
      `}} />
    </div>
  );
}
