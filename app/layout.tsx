import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Playfair_Display } from "next/font/google";
import CustomCursor from "@/app/components/ui/CustomCursor";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hypermeridian.studio"),
  title: {
    default: "Hyper Meridian Studio | Next.js Development, E-Commerce & Custom Software by Shiva Yadav",
    template: "%s | Hyper Meridian Studio",
  },
  description:
    "Hyper Meridian Studio is a high-performance digital product studio founded by Shiva Yadav. We design and engineer high-converting Next.js web applications, headless e-commerce storefronts, custom software platforms, and digital growth engines.",
  keywords: [
    // Agency Branding Keywords
    "Hyper Meridian Studio",
    "Hyper Meridian",
    "Web Development Studio",
    "Next.js Development Agency",
    "React Web Application Studio",
    "Headless E-Commerce Developers",
    "Shopify Hydrogen Development",
    "Custom Software Engineering",
    "UI/UX Design Studio",
    "Conversion Rate Optimization",
    "Performance Web Development",
    "SaaS MVP Development",
    "High Performance Web Apps",
    "Bespoke Web Design Agency",

    // Personal Branding Keywords (Shiva Yadav)
    "Shiva Yadav",
    "Shiva Yadav Developer",
    "Shiva Yadav Software Architect",
    "Shiva Yadav Hyper Meridian",
    "Shiva Yadav Engineer",
    "Shiva Yadav Founder",
    "Shiva Yadav UI Engineer",
    "Shiva Yadav Portfolio",
  ],
  authors: [
    { name: "Shiva Yadav", url: "https://hypermeridian.studio" },
    { name: "Hyper Meridian Studio" },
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
    url: "https://hypermeridian.studio",
    title: "Hyper Meridian Studio | Next.js Development & Custom Software by Shiva Yadav",
    description:
      "High-performance web applications, custom headless e-commerce, and bespoke systems engineering. Architected for conversion, speed, and quiet luxury by Shiva Yadav.",
    siteName: "Hyper Meridian Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hyper Meridian Studio | Next.js Development & Custom Software",
    description: "High-performance Next.js web apps, headless e-commerce & systems engineering by Shiva Yadav.",
    creator: "@hypermeridian",
  },
  alternates: {
    canonical: "https://hypermeridian.studio",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Hyper Meridian Studio",
    "url": "https://hypermeridian.studio",
    "logo": "https://hypermeridian.studio/opengraph-image",
    "founder": {
      "@type": "Person",
      "name": "Shiva Yadav",
      "jobTitle": "Founder & Lead Software Architect",
      "url": "https://hypermeridian.studio"
    },
    "description": "Hyper Meridian Studio designs and engineers high-converting websites, headless e-commerce storefronts, custom software platforms, and digital growth engines.",
    "sameAs": [
      "https://twitter.com/hypermeridian",
      "https://github.com/shivayadav"
    ]
  };

  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Shiva Yadav",
    "jobTitle": "Founder & Lead Software Architect",
    "worksFor": {
      "@type": "Organization",
      "name": "Hyper Meridian Studio"
    },
    "url": "https://hypermeridian.studio",
    "knowsAbout": [
      "Next.js Development",
      "React Engineering",
      "Headless E-Commerce",
      "Software Architecture",
      "UI/UX Design Systems",
      "Performance Optimization"
    ]
  };

  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Hyper Meridian Studio",
    "url": "https://hypermeridian.studio",
    "author": {
      "@type": "Person",
      "name": "Shiva Yadav"
    }
  };

  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="canonical" href="https://hypermeridian.studio" />
        <link rel="alternate" type="text/plain" href="https://hypermeridian.studio/llms.txt" title="LLMs.txt documentation" />
        
        {/* JSON-LD Structured Data for Rich Snippets */}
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
