import { MetadataRoute } from "next";
import config from "@/config.json";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const rawUrl = config.siteUrl || "https://hypermeridianstudio.vercel.app";
  const baseUrl = (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")
    ? rawUrl
    : `https://${rawUrl}`
  ).replace(/\/$/, "");
  const lastModified = new Date();

  const allProjects = (((config as any).projects || (config as any).allProjects || (config as any).selectedWork || []) as Array<{ id: string; hasCaseStudy?: boolean }>);
  const caseStudyUrls = allProjects
    .filter((project) => project.hasCaseStudy)
    .map((project) => ({
      url: `${baseUrl}/work/${project.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const blogPosts = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/work`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...blogPosts,
    ...caseStudyUrls,
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
