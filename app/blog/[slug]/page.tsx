import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import ScrollToTop from "../../components/ui/ScrollToTop";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import config from "@/config.json";

// Direct MDX Component imports for native Next.js @next/mdx support
import Post1 from "@/content/why-high-growth-startups-choose-nextjs-over-wordpress.mdx";
import Post2 from "@/content/interactive-3d-and-gsap-animations-for-conversion.mdx";
import Post3 from "@/content/headless-ecommerce-guide-shopify-storefront-api.mdx";
import Post4 from "@/content/building-scalable-saas-mvps-engineering-handbook.mdx";

const POST_COMPONENTS: Record<string, React.ComponentType> = {
  "why-high-growth-startups-choose-nextjs-over-wordpress": Post1,
  "interactive-3d-and-gsap-animations-for-conversion": Post2,
  "headless-ecommerce-guide-shopify-storefront-api": Post3,
  "building-scalable-saas-mvps-engineering-handbook": Post4,
};

const siteUrl = config.siteUrl || "https://hypermeridianstudio.vercel.app";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found — Hyper Meridian Studio",
    };
  }

  const postUrl = `${siteUrl}/blog/${post.slug}`;

  return {
    title: `${post.title} — Hyper Meridian Studio`,
    description: post.description,
    keywords: post.tags,
    authors: [
      { name: "Shiva Yadav", url: "https://linkedin.com/in/shivaydv" },
      { name: "Hyper Meridian Studio", url: siteUrl },
    ],
    creator: "Shiva Yadav",
    publisher: "Hyper Meridian Studio",
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: postUrl,
      siteName: "Hyper Meridian Studio",
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["Shiva Yadav"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: "@shivay1256",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const MDXContent = POST_COMPONENTS[slug];

  if (!post || !MDXContent) {
    notFound();
  }

  const allPosts = getAllPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const postUrl = `${siteUrl}/blog/${post.slug}`;

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    "headline": post.title,
    "description": post.description,
    "url": postUrl,
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": "Shiva Yadav",
      "url": "https://linkedin.com/in/shivaydv",
    },
    "publisher": {
      "@type": "Organization",
      "name": "Hyper Meridian Studio",
      "url": siteUrl,
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": postUrl,
    },
  };

  return (
    <div style={{ backgroundColor: "var(--color-white)", minHeight: "100vh", color: "var(--color-black)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />

      <Header />

      <article style={{ paddingTop: "clamp(120px, 14vw, 160px)", paddingBottom: "clamp(80px, 10vw, 120px)" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 clamp(20px, 4vw, 36px)" }}>
          
          {/* Back link */}
          <div style={{ marginBottom: 32 }}>
            <Link
              href="/blog"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "#777",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span>Back to Blogs</span>
            </Link>
          </div>

          {/* Minimal Header */}
          <header style={{ marginBottom: 40, borderBottom: "1px solid rgba(0,0,0,0.06)", paddingBottom: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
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
              <span style={{ fontSize: "0.75rem", color: "#999" }}>·</span>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "#888" }}>
                {post.readingTime} · {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </span>
            </div>

            <h1
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.6rem, 3.2vw, 2.2rem)",
                fontWeight: 600,
                letterSpacing: "-0.025em",
                lineHeight: 1.2,
                color: "var(--color-black)",
                marginBottom: 16,
              }}
            >
              {post.title}
            </h1>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.92rem",
                lineHeight: 1.6,
                color: "#666",
                marginBottom: 20,
              }}
            >
              {post.description}
            </p>

            <div style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "#777" }}>
              Author:{" "}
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
              </a>{" "}
              · Founder, Hyper Meridian Studio
            </div>
          </header>

          {/* MDX Content with Tailwind Typography */}
          <div className="prose prose-neutral prose-sm sm:prose-base max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-[var(--color-black)] prose-p:text-[#444] prose-a:text-[var(--color-red)] prose-a:underline prose-a:underline-offset-4 prose-li:text-[#444] prose-strong:text-[var(--color-black)]">
            <MDXContent />
          </div>

          {/* Minimalist Bottom Touchpoint */}
          <div
            style={{
              marginTop: 56,
              paddingTop: 24,
              borderTop: "1px solid rgba(0,0,0,0.06)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem", color: "#666", margin: 0 }}>
              Interested in collaborating?{" "}
              <Link
                href="/contact"
                style={{
                  color: "var(--color-black)",
                  fontWeight: 600,
                  textDecoration: "underline",
                  textUnderlineOffset: 3,
                }}
              >
                Get in touch
              </Link>
            </p>

            <a
              href="https://linkedin.com/in/shivaydv"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.78rem",
                color: "#777",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              Connect on LinkedIn ↗
            </a>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div style={{ marginTop: 48, paddingTop: 32, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  color: "#999",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  display: "block",
                  marginBottom: 16,
                }}
              >
                More Articles
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: 16,
                      padding: "8px 0",
                    }}
                    className="related-item-link"
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        color: "var(--color-black)",
                      }}
                    >
                      {related.title}
                    </span>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "#999", whiteSpace: "nowrap" }}>
                      {related.readingTime}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </article>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
