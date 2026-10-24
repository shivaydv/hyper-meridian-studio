import { MetadataRoute } from "next";
import config from "@/config.json";


export default function robots(): MetadataRoute.Robots {
  const rawUrl = config.siteUrl || "https://hypermeridianstudio.vercel.app";
  const baseUrl = (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")
    ? rawUrl
    : `https://${rawUrl}`
  ).replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
          "CCBot",
          "cohere-ai",
          "Bytespider"
        ],
        allow: ["/", "/llms.txt", "/llms-full.txt", "/blog", "/work"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
