import { MetadataRoute } from "next";
import config from "@/config.json";


export default function robots(): MetadataRoute.Robots {
  const baseUrl = `https://${config.siteUrl}` || "http://localhost:3000";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
