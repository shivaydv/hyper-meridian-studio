import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import ScrollToTop from "@/app/components/ui/ScrollToTop";
import CaseStudyMedia from "./CaseStudyMedia";
import CaseStudyTransition from "./CaseStudyTransition";
import BackToTopButton from "./BackToTopButton";
import config from "@/config.json";

interface Props {
  params: Promise<{ id: string }>;
}

interface GalleryItem {
  type: "image" | "video";
  url: string;
  title?: string;
  fullWidth?: boolean;
}

interface ProjectItem {
  id: string;
  name: string;
  category: string;
  categories?: string[];
  image?: string;
  video?: string;
  year?: string;
  featured?: boolean;
  description?: string;
  liveUrl?: string;
  hasCaseStudy?: boolean;
  mediaFit?: "cover" | "contain";
  role?: string;
  client?: string;
  gallery?: GalleryItem[];
}

// Resilient helper to normalize projects from config whether stored as projects, allProjects, or selectedWork
function getProjects(): ProjectItem[] {
  const rawList = (config as any).projects || (config as any).allProjects || (config as any).selectedWork || [];
  return rawList.map((p: any) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    categories: p.categories && p.categories.length > 0 ? p.categories : [p.category],
    image: p.image,
    video: p.video || p.caseStudy?.video,
    year: p.year || "2024",
    featured: Boolean(p.featured),
    description: p.description || p.caseStudy?.overview || "",
    liveUrl: p.liveUrl,
    hasCaseStudy: Boolean(p.hasCaseStudy),
    mediaFit: p.mediaFit || "contain",
    client: p.client || p.caseStudy?.client || p.name,
    role: p.role || p.caseStudy?.role || "Design & Development",
    gallery: (p.gallery && p.gallery.length > 0)
      ? p.gallery
      : (p.caseStudy?.gallery && p.caseStudy.gallery.length > 0)
        ? p.caseStudy.gallery.map((g: any) => typeof g === "string" ? { type: "image", url: g } : g)
        : [],
  }));
}

export async function generateStaticParams() {
  const projects = getProjects();
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const projects = getProjects();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} — Hyper Meridian Studio`,
      description: project.description,
      images: project.image ? [{ url: project.image }] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const projects = getProjects();
  const currentIndex = projects.findIndex((p) => p.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];

  // Next and Previous project navigation
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="bg-white text-black min-h-screen flex flex-col justify-between selection:bg-black selection:text-white">
      {/* Scroll restoration helper */}
      <ScrollToTop />

      <Header />

      <CaseStudyTransition>
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-zinc-500 hover:text-black transition-colors no-underline group"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="transition-transform group-hover:-translate-x-1"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to All Projects</span>
          </Link>

          <span className="font-sans text-xs font-medium text-zinc-400">
            Project {String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Project Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-red)]" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-red)]">
              {project.categories?.[0] || project.category}
            </span>
            <span className="text-zinc-300">•</span>
            <span className="font-sans text-xs font-medium text-zinc-500">{project.year}</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-black mb-4 max-w-[900px] leading-[1.1]">
            {project.name}
          </h1>

          {project.description && (
            <p className="font-sans text-base sm:text-xl leading-relaxed text-zinc-600 max-w-[760px] font-normal mb-8">
              {project.description}
            </p>
          )}

          {/* Minor Details Metadata Grid Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 sm:p-7 bg-zinc-50 rounded-2xl border border-zinc-200/80 mb-10">
            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Client
              </span>
              <span className="font-sans text-sm font-semibold text-zinc-900 block truncate">
                {project.client || project.name}
              </span>
            </div>

            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Services
              </span>
              <span className="font-sans text-sm font-semibold text-zinc-900 block truncate">
                {/* {project.role || "Design & Development"} */}
                Design & Development
              </span>
            </div>

            <div>
              {/* <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Year
              </span>
              <span className="font-sans text-sm font-semibold text-zinc-900 block">
                {project.year}
              </span> */}
            </div>

            <div className="flex items-center sm:justify-end">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white no-underline font-sans text-xs font-semibold hover:bg-[var(--color-red)] hover:-translate-y-0.5 transition-all shadow-sm"
                >
                  <span>Visit Live Site</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              ) : (
                <span className="font-sans text-xs font-medium text-zinc-400">Internal Project</span>
              )}
            </div>
          </div>
        </div>

        {/* Primary Hero Showcase (Auto-Adapts to any video or image size with zero clipping) */}
        {(project.video || project.image) && (
          <div className="w-full mb-12 shadow-lg rounded-2xl border border-zinc-200/90 overflow-hidden bg-zinc-950">
            <CaseStudyMedia
              videoUrl={project.video}
              imageUrl={project.image}
              posterUrl={project.image}
              title={project.name}
            />
          </div>
        )}

        {/* Multiple Photos & Videos Showcase — Pinterest-style masonry */}
        {project.gallery && project.gallery.length > 0 && (() => {
          // Split gallery items into rows: fullWidth items get their own row,
          // non-fullWidth items are distributed into two columns for masonry
          const fullWidthItems: { item: typeof project.gallery[0]; idx: number }[] = [];
          const columnItems: { item: typeof project.gallery[0]; idx: number }[] = [];

          project.gallery.forEach((item, idx) => {
            if (item.fullWidth) {
              fullWidthItems.push({ item, idx });
            } else {
              columnItems.push({ item, idx });
            }
          });

          const leftCol = columnItems.filter((_, i) => i % 2 === 0);
          const rightCol = columnItems.filter((_, i) => i % 2 !== 0);

          // Determine render order: column pair first, then fullWidth items
          return (
            <div className="mb-14 flex flex-col gap-4">
              {/* Two-column masonry section */}
              {columnItems.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                  {/* Left column */}
                  <div className="flex flex-col gap-4">
                    {leftCol.map(({ item, idx }) => (
                      <div key={idx} className="w-full rounded-2xl overflow-hidden border border-zinc-200/80 shadow-sm">
                        <CaseStudyMedia
                          videoUrl={item.type === "video" ? item.url : undefined}
                          imageUrl={item.type === "image" ? item.url : undefined}
                          posterUrl={item.type === "image" ? item.url : project.image}
                          title={item.title || `${project.name} Media ${idx + 1}`}
                        />
                      </div>
                    ))}
                  </div>
                  {/* Right column */}
                  <div className="flex flex-col gap-4">
                    {rightCol.map(({ item, idx }) => (
                      <div key={idx} className="w-full rounded-2xl overflow-hidden border border-zinc-200/80 shadow-sm">
                        <CaseStudyMedia
                          videoUrl={item.type === "video" ? item.url : undefined}
                          imageUrl={item.type === "image" ? item.url : undefined}
                          posterUrl={item.type === "image" ? item.url : project.image}
                          title={item.title || `${project.name} Media ${idx + 1}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Full-width items */}
              {fullWidthItems.map(({ item, idx }) => (
                <div key={idx} className="w-full rounded-2xl overflow-hidden border border-zinc-200/80 shadow-sm">
                  <CaseStudyMedia
                    videoUrl={item.type === "video" ? item.url : undefined}
                    imageUrl={item.type === "image" ? item.url : undefined}
                    posterUrl={item.type === "image" ? item.url : project.image}
                    title={item.title || `${project.name} Media ${idx + 1}`}
                  />
                </div>
              ))}
            </div>
          );
        })()}

        {/* Project Navigation Footer Bar */}
        <div className="border-t border-b border-zinc-200 py-8 flex justify-between items-center gap-4 mt-8">
          <Link
            href={`/work/${prevProject.id}`}
            className="group flex flex-col text-left no-underline text-black"
          >
            <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-zinc-400 group-hover:text-black transition-colors mb-1">
              ← Previous Project
            </span>
            <span className="font-heading text-lg sm:text-xl font-bold group-hover:text-[var(--color-red)] transition-colors">
              {prevProject.name}
            </span>
          </Link>

          <BackToTopButton />

          <Link
            href={`/work/${nextProject.id}`}
            className="group flex flex-col text-right no-underline text-black"
          >
            <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-zinc-400 group-hover:text-black transition-colors mb-1">
              Next Project →
            </span>
            <span className="font-heading text-lg sm:text-xl font-bold group-hover:text-[var(--color-red)] transition-colors">
              {nextProject.name}
            </span>
          </Link>
        </div>
      </CaseStudyTransition>

      <Footer />
    </div>
  );
}
