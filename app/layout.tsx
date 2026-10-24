import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Playfair_Display } from "next/font/google";
import CustomCursor from "@/app/components/ui/CustomCursor";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["italic"],
  display: "swap",
});

import config from "@/config.json";

const siteUrl = config.siteUrl || "https://hypermeridianstudio.vercel.app";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Hyper Meridian Studio",
  appleWebApp: {
    title: "Hyper Meridian Studio",
    statusBarStyle: "default",
    capable: true,
  },
  manifest: "/manifest.webmanifest",
  title: {
    default: "Hyper Meridian Studio | 3D Website Design & Animated Web Development",
    template: "%s — Hyper Meridian Studio",
  },
  description:
    "Hyper Meridian Studio is an award-caliber digital product studio founded by Shiva Yadav. Specializing in high-performance Next.js web applications, interactive 3D website design, GSAP animated web development, and bespoke digital experiences.",
  keywords: [
    // ── Primary Brand & Identity Keywords ──
    "Hyper Meridian Studio",
    "Hyper Meridian",
    "Hyper Meridian Agency",
    "Hyper Meridian Web Studio",
    "Shiva Yadav",
    "Shiva Yadav Developer",
    "Shiva Yadav Software Architect",
    "Shiva Yadav Creative Developer",
    "Shiva Yadav Portfolio",

    // ── 3D Website Design & WebGL ──
    "3D website design",
    "3D web development",
    "interactive 3D websites",
    "Three.js development",
    "WebGL website design",
    "Spline 3D web design",
    "immersive web experiences",
    "3D digital agency",
    "3D landing page development",

    // ── Animated Website Development & Motion Design ──
    "animated website development",
    "GSAP website animation",
    "interactive web animation",
    "Awwwards style website design",
    "scroll driven web animation",
    "micro interactions web design",
    "creative frontend developer",
    "smooth scroll web experience",
    "award winning website design",

    // ── Core Website & Web Application Development ──
    "website development",
    "Next.js development agency",
    "React web application studio",
    "custom software platform development",
    "high-performance web development",
    "headless e-commerce development",
    "bespoke digital product studio",
    "SaaS landing page development",
    "modern website design and development",

    // ── High-Intent Client & Freelance Keywords ──
    "hire creative web developer",
    "freelance 3D web developer",
    "creative agency for tech startups",
    "conversion rate optimization studio"
  ],
  authors: [
    { name: "Shiva Yadav", url: "https://shivayadav.dev" },
    { name: "Hyper Meridian Studio", url: siteUrl },
  ],
  creator: "Shiva Yadav",
  publisher: "Hyper Meridian Studio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Hyper Meridian Studio | 3D Website Design & Animated Web Development",
    description:
      "Award-caliber Next.js web applications, interactive 3D web design, GSAP animations, and bespoke systems engineering by Shiva Yadav.",
    siteName: "Hyper Meridian Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hyper Meridian Studio | 3D Website Design & Animated Web Development",
    description:
      "High-performance Next.js web applications, interactive 3D web design, and bespoke creative engineering by Shiva Yadav.",
    creator: "@shivay1256",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    "name": "Hyper Meridian Studio",
    "alternateName": ["Hyper Meridian", "HyperMeridianStudio"],
    "url": `${siteUrl}/`,
    "logo": `${siteUrl}/opengraph-image`,
    "image": `${siteUrl}/opengraph-image`,
    "email": config.email,
    "founder": {
      "@id": `${siteUrl}/#founder`
    },
    "description": "Hyper Meridian Studio specializes in high-performance Next.js web development, interactive 3D website design, GSAP motion engineering, headless e-commerce, and custom software platforms.",
    "sameAs": [
      "https://x.com/shivay1256",
      "https://github.com/shivaydv",
      "https://linkedin.com/in/shivaydv",
      "https://instagram.com/hypermeridianstudio",
      "https://www.youtube.com/@shivay1256",
      "https://shivayadav.dev"
    ]
  };

  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#founder`,
    "name": "Shiva Yadav",
    "jobTitle": "Founder & Lead Software Architect",
    "worksFor": {
      "@id": `${siteUrl}/#organization`
    },
    "url": "https://shivayadav.dev",
    "email": "shivaydv1256@gmail.com",
    "sameAs": [
      "https://shivayadav.dev",
      "https://github.com/shivaydv",
      "https://x.com/shivay1256",
      "https://linkedin.com/in/shivaydv",
      "https://www.youtube.com/@shivay1256",
      "https://instagram.com/shivay1256"
    ],
    "knowsAbout": [
      "3D Website Design",
      "Animated Website Development",
      "GSAP Motion & Web Animations",
      "WebGL & Three.js",
      "Next.js Development",
      "React Engineering",
      "Creative Frontend Architecture",
      "UI/UX Design Systems",
      "Performance Optimization",
      "Headless E-Commerce"
    ]
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    "name": "Hyper Meridian Studio",
    "alternateName": [
      "Hyper Meridian",
      "HyperMeridianStudio",
      "Hyper Meridian Studio | 3D Website Design & Animated Web Development"
    ],
    "url": `${siteUrl}/`,
    "description": "Hyper Meridian Studio is an award-caliber digital product studio founded by Shiva Yadav. Specializing in high-performance Next.js web applications, interactive 3D website design, GSAP animations, and bespoke systems engineering.",
    "publisher": {
      "@id": `${siteUrl}/#organization`
    },
    "inLanguage": "en-US"
  };

  const jsonLdNav = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Primary Site Navigation",
    "itemListElement": [
      {
        "@type": "SiteNavigationElement",
        "position": 1,
        "name": "Our Works",
        "description": "Portfolio of 3D, animated, and high-performance digital products engineered by Hyper Meridian Studio.",
        "url": `${siteUrl}/work`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 2,
        "name": "Services",
        "description": "3D website design, GSAP animations, Next.js web application architecture, and headless e-commerce.",
        "url": `${siteUrl}/#services`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 3,
        "name": "About Studio",
        "description": "Design philosophy, engineering principles, and craft standards behind Hyper Meridian Studio.",
        "url": `${siteUrl}/#about`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 4,
        "name": "Insights & Blog",
        "description": "Engineering articles and design insights on Next.js, 3D web development, and digital presence.",
        "url": `${siteUrl}/blog`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 5,
        "name": "Let's Talk",
        "description": "Schedule a 15-minute discovery call or submit a bespoke project inquiry.",
        "url": `${siteUrl}/contact`
      }
    ]
  };

  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${playfair.variable}`}>
      <head>
        <meta name="application-name" content="Hyper Meridian Studio" />
        <meta name="apple-mobile-web-app-title" content="Hyper Meridian Studio" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="alternate" type="text/plain" href={`${siteUrl}/llms.txt`} title="LLMs.txt documentation" />
        
        {/* JSON-LD Structured Data for Google Site Names & Rich Snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdNav) }}
        />
      </head>
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
