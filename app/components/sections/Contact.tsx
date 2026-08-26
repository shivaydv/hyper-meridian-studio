"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const SERVICES_LIST = [
  "Brand Identity",
  "Website Design & Dev",
  "E-Commerce Experience",
  "Digital Experiences",
  "Custom Software",
];

const BUDGET_RANGES = [
  "$5k – $10k",
  "$10k – $25k",
  "$25k – $50k",
  "$50k+",
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<"email" | "cal">("email");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const STUDIO_GMAIL = "hypermeridianstudio@gmail.com";
  // Replace with your real Cal.com link when ready
  const CAL_EMBED_URL = "https://cal.com/hyper-meridian-studio/30min?embed=true";

  useEffect(() => {


    const ctx = gsap.context(() => {
      // Header entrance animation
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          {
            y: 40,
            opacity: 0,
            clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          },
          {
            y: 0,
            opacity: 1,
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 85%",
            },
          }
        );
      }

      // Card entrance animation
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top 85%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STUDIO_GMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        padding: "160px 0 200px 0",
        backgroundColor: "var(--color-white)",
        color: "var(--color-black)",
        position: "relative",
      }}
    >
      <div className="container" style={{ padding: "0 clamp(24px, 4vw, 80px)", maxWidth: "1440px", margin: "0 auto" }}>
        
        {/* Section Header */}
        <div style={{ maxWidth: 860, marginBottom: 60 }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
            <span style={{ 
              fontFamily: "var(--font-body)", 
              fontWeight: 700, 
              fontSize: "0.95rem", 
              letterSpacing: "0.04em", 
              color: "var(--color-red)" 
            }}>
              ( START A PROJECT )
            </span>
          </div>

          <h2
            ref={titleRef}
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.6rem, 5.2vw, 4.8rem)",
              fontWeight: 700,
              lineHeight: 1.05,
              color: "var(--color-black)",
              letterSpacing: "-0.04em",
              margin: 0,
              willChange: "transform, opacity, clip-path",
            }}
          >
            Let's build something people remember.
          </h2>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.1rem",
              lineHeight: 1.6,
              color: "rgba(0,0,0,0.7)",
              marginTop: 24,
            }}
          >
            Have a project in mind, need a brand overhaul, or want to schedule a strategy call? 
            Reach out directly via Gmail or pick a time on our Cal.com calendar.
          </p>
        </div>

        {/* Tab Switcher: Direct Email / Form vs Cal.com Scheduler */}
        <div 
          ref={cardRef}
          style={{
            backgroundColor: "#0d0d0d",
            color: "#ffffff",
            borderRadius: 32,
            padding: "clamp(32px, 5vw, 64px)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.12)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Subtle Red Ambient Gradient Glow inside card */}
          <div 
            style={{
              position: "absolute",
              top: "-150px",
              right: "-150px",
              width: "400px",
              height: "400px",
              background: "radial-gradient(circle, rgba(255, 90, 38, 0.15) 0%, rgba(0,0,0,0) 70%)",
              pointerEvents: "none",
            }}
          />

          {/* Mode Switcher Buttons */}
          <div style={{ display: "flex", gap: 12, marginBottom: 48, flexWrap: "wrap" }}>
            <button
              onClick={() => setActiveTab("email")}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                fontWeight: 600,
                padding: "14px 28px",
                borderRadius: 50,
                border: "none",
                cursor: "pointer",
                backgroundColor: activeTab === "email" ? "var(--color-red)" : "rgba(255,255,255,0.08)",
                color: "#ffffff",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Send Message / Gmail
            </button>

            <button
              onClick={() => setActiveTab("cal")}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                fontWeight: 600,
                padding: "14px 28px",
                borderRadius: 50,
                border: "none",
                cursor: "pointer",
                backgroundColor: activeTab === "cal" ? "var(--color-red)" : "rgba(255,255,255,0.08)",
                color: "#ffffff",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Schedule Meeting (Cal.com)
            </button>
          </div>

          {/* ── TAB 1: GMAIL & DIRECT INQUIRY FORM ── */}
          {activeTab === "email" && (
            <div>
              {/* Fast Gmail Action Bar */}
              <div 
                style={{ 
                  display: "flex", 
                  flexWrap: "wrap", 
                  alignItems: "center", 
                  gap: 16, 
                  backgroundColor: "rgba(255,255,255,0.05)", 
                  padding: "20px 24px", 
                  borderRadius: 18,
                  marginBottom: 40,
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: "1.2rem" }}>✉️</span>
                  <div>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block" }}>
                      Direct Studio Email
                    </span>
                    <a 
                      href={`mailto:${STUDIO_GMAIL}`} 
                      style={{ fontFamily: "var(--font-body)", fontSize: "1.05rem", fontWeight: 700, color: "#fff", textDecoration: "none" }}
                    >
                      {STUDIO_GMAIL}
                    </a>
                  </div>
                </div>

                <div style={{ marginLeft: "auto", display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${STUDIO_GMAIL}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      backgroundColor: "#ea4335", // Gmail red
                      color: "#fff",
                      padding: "10px 20px",
                      borderRadius: 40,
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      transition: "transform 0.2s ease",
                    }}
                  >
                    Open in Gmail →
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      backgroundColor: "rgba(255,255,255,0.12)",
                      color: "#fff",
                      padding: "10px 20px",
                      borderRadius: 40,
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {copiedEmail ? "✓ Email Copied!" : "Copy Email"}
                  </button>
                </div>
              </div>

              {/* Interactive Inquiry Form */}
              {formSubmitted ? (
                <div style={{ padding: "60px 0", textAlign: "center" }}>
                  <div style={{ fontSize: "3rem", marginBottom: 16 }}>🚀</div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 700, margin: 0, marginBottom: 12 }}>
                    Message Received!
                  </h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "1.05rem", color: "rgba(255,255,255,0.7)", maxWidth: 500, margin: "0 auto" }}>
                    Thank you for reaching out. We will review your project details and respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                  {/* Service Selector Chips */}
                  <div>
                    <label style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 16 }}>
                      What do you need help with?
                    </label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {SERVICES_LIST.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "0.85rem",
                              fontWeight: 500,
                              padding: "10px 20px",
                              borderRadius: 40,
                              border: active ? "1px solid var(--color-red)" : "1px solid rgba(255,255,255,0.15)",
                              backgroundColor: active ? "rgba(255, 90, 38, 0.2)" : "rgba(255,255,255,0.03)",
                              color: active ? "#ffffff" : "rgba(255,255,255,0.8)",
                              cursor: "pointer",
                              transition: "all 0.25s ease",
                            }}
                          >
                            {active ? "✓ " : "+ "}{service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Selector Chips */}
                  <div>
                    <label style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: 16 }}>
                      Expected Project Budget
                    </label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {BUDGET_RANGES.map((b) => {
                        const active = selectedBudget === b;
                        return (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setSelectedBudget(b)}
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "0.85rem",
                              fontWeight: 500,
                              padding: "10px 20px",
                              borderRadius: 40,
                              border: active ? "1px solid var(--color-red)" : "1px solid rgba(255,255,255,0.15)",
                              backgroundColor: active ? "var(--color-red)" : "rgba(255,255,255,0.03)",
                              color: "#ffffff",
                              cursor: "pointer",
                              transition: "all 0.25s ease",
                            }}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email inputs */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
                    <div>
                      <label style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 8 }}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "16px 20px",
                          borderRadius: 14,
                          backgroundColor: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.15)",
                          color: "#ffffff",
                          fontFamily: "var(--font-body)",
                          fontSize: "1rem",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 8 }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "16px 20px",
                          borderRadius: 14,
                          backgroundColor: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.15)",
                          color: "#ffffff",
                          fontFamily: "var(--font-body)",
                          fontSize: "1rem",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                  </div>

                  {/* Message Input */}
                  <div>
                    <label style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 8 }}>
                      Project Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project goals, timelines, or specific requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "16px 20px",
                        borderRadius: 14,
                        backgroundColor: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        color: "#ffffff",
                        fontFamily: "var(--font-body)",
                        fontSize: "1rem",
                        outline: "none",
                        resize: "vertical",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  {/* Submit CTA */}
                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                    <button
                      type="submit"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        backgroundColor: "var(--color-red)",
                        color: "#ffffff",
                        padding: "16px 40px",
                        borderRadius: 50,
                        border: "none",
                        cursor: "pointer",
                        letterSpacing: "0.02em",
                        boxShadow: "0 10px 25px rgba(255, 90, 38, 0.3)",
                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      }}
                    >
                      Send Project Inquiry →
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* ── TAB 2: CAL.COM MEETING SCHEDULER ── */}
          {activeTab === "cal" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
                <div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 700, margin: 0, color: "#fff" }}>
                    Book a 15-Min Discovery Call
                  </h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", margin: "4px 0 0 0" }}>
                    Pick a convenient time directly on Cal.com to discuss your project scope and timelines.
                  </p>
                </div>

                <a
                  href="https://cal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "var(--color-red)",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  Open Cal.com in new tab ↗
                </a>
              </div>

              {/* Embedded Cal.com Frame Container */}
              <div 
                style={{
                  width: "100%",
                  height: "620px",
                  borderRadius: 20,
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.1)",
                  position: "relative",
                }}
              >
                <iframe
                  src={CAL_EMBED_URL}
                  title="Schedule a meeting with Hyper Meridian Studio via Cal.com"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  style={{ border: "none" }}
                />
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
