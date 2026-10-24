import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/ui/ScrollToTop";
import { getAllPosts } from "@/lib/blog";
import config from "@/config.json";

const siteUrl = config.siteUrl || "https://hypermeridianstudio.vercel.app";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Engineering notes, web architecture, and design perspectives by Shiva Yadav at Hyper Meridian Studio.",
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: "Blogs — Hyper Meridian Studio",
    description:
      "Engineering notes, web architecture, and design perspectives by Shiva Yadav at Hyper Meridian Studio.",
    url: `${siteUrl}/blog`,
    siteName: "Hyper Meridian Studio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs — Hyper Meridian Studio",
    description:
      "Engineering notes, web architecture, and design perspectives by Shiva Yadav at Hyper Meridian Studio.",
    creator: "@shivay1256",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/blog#blog`,
    "name": "Hyper Meridian Studio Blogs",
    "description": "Engineering notes and web design perspectives by Shiva Yadav.",
    "url": `${siteUrl}/blog`,
    "publisher": {
      "@type": "Organization",
      "name": "Hyper Meridian Studio",
      "url": siteUrl,
    },
    "blogPost": posts.map((post) => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.description,
      "url": `${siteUrl}/blog/${post.slug}`,
      "datePublished": post.publishedAt,
      "author": {
        "@type": "Person",
        "name": post.author,
        "url": "https://linkedin.com/in/shivaydv",
      },
    })),
  };

  return (
    <div style={{ backgroundColor: "var(--color-white)", minHeight: "100vh", color: "var(--color-black)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <Header />

      <main style={{ paddingTop: "clamp(120px, 14vw, 160px)", paddingBottom: "clamp(80px, 10vw, 120px)" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 clamp(20px, 4vw, 40px)" }}>
          
          {/* Minimal Header */}
          <div style={{ marginBottom: "clamp(36px, 6vw, 60px)" }}>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.72rem",
                color: "var(--color-red)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                display: "inline-block",
                marginBottom: 12,
              }}
            >
              ( PERSPECTIVES & JOURNAL )
            </span>
            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.75rem, 3.2vw, 2.4rem)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                color: "var(--color-black)",
                margin: "0 0 12px 0",
              }}
            >
              Notes on craft, speed, and architecture.
            </h1>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.88rem",
                color: "#666",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Written by{" "}
              <a
                href="https://linkedin.com/in/shivaydv"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--color-black)",
                  fontWeight: 600,
                  textDecoration: "underline",
                  textUnderlineOffset: 3,
                }}
              >
                Shiva Yadav
              </a>
              . Focused on Next.js, 3D web design, performance engineering, and digital products.
            </p>
          </div>

          {/* Minimalist Articles List - Entire card is clickable */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="minimal-blog-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  padding: "clamp(20px, 3vw, 28px)",
                  borderRadius: 14,
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(0, 0, 0, 0.08)",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                {/* Top Meta: Category & Date */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "var(--color-red)",
                    }}
                  >
                    {post.category}
                  </span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "#888" }}>
                    {post.readingTime} · {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>

                {/* Title */}
                <h2
                  className="card-title"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.15rem, 1.8vw, 1.35rem)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.3,
                    color: "var(--color-black)",
                    margin: 0,
                    transition: "color 0.2s ease",
                  }}
                >
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    color: "#666",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {post.description}
                </p>

                {/* Bottom Row: Author & Link */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 8, marginTop: 4, borderTop: "1px solid rgba(0,0,0,0.05)" }}>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "#888" }}>
                    By <span style={{ color: "#222", fontWeight: 600 }}>Shiva Yadav</span>
                  </span>
                  <span
                    className="minimal-read-link"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "var(--color-black)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span>Read</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
