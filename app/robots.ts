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
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
