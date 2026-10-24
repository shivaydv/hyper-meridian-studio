export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  authorRole: string;
  authorUrl: string;
  readingTime: string;
  category: "Engineering" | "Design & 3D" | "E-Commerce" | "Architecture";
  tags: string[];
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "why-high-growth-startups-choose-nextjs-over-wordpress",
    title: "Why High-Growth Startups are Choosing Next.js Over WordPress & Webflow in 2026",
    description: "An architectural breakdown of why venture-backed startups and modern brands are migrating from monolithic CMSs to Next.js App Router for sub-second performance, bespoke UX, and enterprise scalability.",
    publishedAt: "2026-03-15",
    author: "Shiva Yadav",
    authorRole: "Founder & Lead Software Architect",
    authorUrl: "https://shivayadav.dev",
    readingTime: "6 min read",
    category: "Engineering",
    tags: ["Next.js", "Web Development", "Performance", "React", "Architecture", "CMS"],
  },
  {
    slug: "interactive-3d-and-gsap-animations-for-conversion",
    title: "The ROI of Craft: How 3D & GSAP Web Animations Drive High-Ticket Conversions",
    description: "Why award-winning motion design and interactive 3D elements are not just eye candy, but calculated conversion drivers for luxury brands and modern tech products.",
    publishedAt: "2026-03-02",
    author: "Shiva Yadav",
    authorRole: "Founder & Lead Software Architect",
    authorUrl: "https://shivayadav.dev",
    readingTime: "5 min read",
    category: "Design & 3D",
    tags: ["3D Web Design", "GSAP", "Three.js", "Conversion Rate", "Creative Direction", "UI/UX"],
  },
  {
    slug: "headless-ecommerce-guide-shopify-storefront-api",
    title: "Headless E-Commerce Architecture: Scaling Shopify with Next.js & Sub-Second Speeds",
    description: "A comprehensive guide to decoupling Shopify with Next.js App Router and the Storefront API to unlock instant filtering, custom checkouts, and explosive conversion rates.",
    publishedAt: "2026-02-18",
    author: "Shiva Yadav",
    authorRole: "Founder & Lead Software Architect",
    authorUrl: "https://shivayadav.dev",
    readingTime: "7 min read",
    category: "E-Commerce",
    tags: ["Shopify", "Headless Commerce", "Next.js", "E-Commerce", "Storefront API", "Speed"],
  },
  {
    slug: "building-scalable-saas-mvps-engineering-handbook",
    title: "From Concept to Scalable SaaS: An Engineer's Blueprint for Modern Web Applications",
    description: "Insights from building production developer tools like Dev Axioms and Zed UI: architecture choices, database schema design, and shipping high-performance software fast.",
    publishedAt: "2026-01-28",
    author: "Shiva Yadav",
    authorRole: "Founder & Lead Software Architect",
    authorUrl: "https://shivayadav.dev",
    readingTime: "6 min read",
    category: "Architecture",
    tags: ["SaaS", "Full Stack", "System Design", "Dev Axioms", "Zed UI", "PostgreSQL"],
  },
];

export function getAllPosts(): BlogPostMeta[] {
  return BLOG_POSTS.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPostMeta | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
