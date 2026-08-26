import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import ScrollToTop from "@/app/components/ui/ScrollToTop";
import CaseStudyMedia from "./CaseStudyMedia";
import CaseStudyTransition from "./CaseStudyTransition";
import config from "@/config.json";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return config.selectedWork.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = config.selectedWork.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Not Found | Hyper Meridian Studio",
    };
  }

  return {
    title: `${project.name} — Case Study | Hyper Meridian Studio`,
    description: project.caseStudy?.overview || project.description,
    openGraph: {
      title: `${project.name} Case Study | ${config.studioName}`,
      description: project.caseStudy?.overview || project.description,
      images: [{ url: project.image }],
    },
  };
}

interface CaseStudyData {
  client?: string;
  role?: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  techStack?: string[];
  stats?: { label: string; value: string }[];
  video?: string;
  gallery?: string[];
  mediaFit?: "cover" | "contain";
}

interface ProjectItem {
  id: string;
  name: string;
  category: string;
  image: string;
  video?: string;
  year?: string;
  description?: string;
  liveUrl?: string;
  hasCaseStudy?: boolean;
  mediaFit?: "cover" | "contain";
  caseStudy?: CaseStudyData;
}

const projects = config.selectedWork as ProjectItem[];

export default async function CaseStudyPage({ params }: Props) {
  const { id } = await params;
  const currentIndex = projects.findIndex((p) => p.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const { caseStudy } = project;

  // Next and Previous project navigation
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  // Helper for dynamic font size on metrics to handle long values gracefully
  const getMetricFontSize = (value: string) => {
    if (value.length > 14) return "text-xs sm:text-sm font-bold tracking-tight";
    if (value.length > 8) return "text-sm sm:text-base font-bold tracking-tight";
    return "text-lg sm:text-xl font-bold tracking-tight";
  };

  return (
    <div className="bg-white text-black min-h-screen flex flex-col justify-between selection:bg-black selection:text-white">
      {/* Scroll restoration helper */}
      <ScrollToTop />

      <Header />

      <CaseStudyTransition>
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-zinc-500 hover:text-black transition-colors no-underline"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>Back to Selected Work</span>
          </Link>

          <span className="font-sans text-xs font-medium text-zinc-400">
            Case Study 0{currentIndex + 1} / 0{config.selectedWork.length}
          </span>
        </div>

        {/* Hero Section */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-red)]" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-red)]">
              {project.category}
            </span>
            <span className="text-zinc-300">•</span>
            <span className="font-sans text-xs font-medium text-zinc-500">{project.year}</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-black mb-4 max-w-[850px] leading-[1.1]">
            {project.name}
          </h1>

          <p className="font-sans text-base sm:text-xl leading-relaxed text-zinc-600 max-w-[760px] font-normal mb-8">
            {caseStudy?.overview || project.description}
          </p>

          {/* Quick Metadata Grid Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 sm:p-7 bg-zinc-50 rounded-2xl border border-zinc-200/80 mb-10">
            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Client
              </span>
              <span className="font-sans text-sm font-semibold text-zinc-900 block truncate">
                {caseStudy?.client || project.name}
              </span>
            </div>

            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Role & Scope
              </span>
              <span className="font-sans text-sm font-semibold text-zinc-900 block truncate">
                {caseStudy?.role || "Design & Development"}
              </span>
            </div>

            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Year
              </span>
              <span className="font-sans text-sm font-semibold text-zinc-900 block">
                {project.year}
              </span>
            </div>

            <div className="flex items-center sm:justify-end">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white no-underline font-sans text-xs font-semibold hover:bg-zinc-800 transition-colors shadow-sm"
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

        {/* Hero Media Showcase */}
        {(() => {
          const mediaFit = caseStudy?.mediaFit || project.mediaFit || "cover";
          const fitClassName = mediaFit === "contain" ? "object-contain p-4 sm:p-8 bg-zinc-50" : "object-cover";

          return (
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-zinc-200/90 shadow-lg mb-14 bg-zinc-100">
              <CaseStudyMedia
                videoUrl={caseStudy?.video || project.video}
                imageUrl={project.image}
                title={project.name}
                fitClassName={fitClassName}
              />
            </div>
          );
        })()}

        {/* Key Metrics / Impact Grid (Minimal & Compact) */}
        {caseStudy?.stats && caseStudy.stats.length > 0 && (
          <div className="mb-16">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">
              Measurable Impact & Results
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {caseStudy.stats.map((stat: { label: string; value: string }, idx: number) => (
                <div
                  key={idx}
                  className="bg-zinc-50/80 border border-zinc-200/60 rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:border-zinc-300 transition-all"
                >
                  <span className={`font-heading text-black block mb-1 leading-tight ${getMetricFontSize(stat.value)}`}>
                    {stat.value}
                  </span>
                  <span className="font-sans text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detailed Narrative Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 mb-20 border-t border-zinc-200 pt-16">
          {/* Left Column: Challenge */}
          <div className="lg:col-span-6">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-red)] block mb-3">
              01. The Challenge
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-black mb-5">
              Identifying core friction points and opportunity gaps.
            </h3>
            <p className="font-sans text-base sm:text-lg leading-relaxed text-zinc-600">
              {caseStudy?.challenge ||
                "Addressing operational bottlenecks, modernizing legacy design patterns, and establishing an agile platform designed for scale."}
            </p>
          </div>

          {/* Right Column: Solution & Tech Stack */}
          <div className="lg:col-span-6">
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-black block mb-3">
              02. The Solution
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-black mb-5">
              Architected for high velocity, performance, and conversion.
            </h3>
            <p className="font-sans text-base sm:text-lg leading-relaxed text-zinc-600 mb-8">
              {caseStudy?.solution ||
                "Combining responsive visual systems, clean modular code, and sub-second load times into a cohesive digital ecosystem."}
            </p>

            {/* Tech Stack Pills */}
            {caseStudy?.techStack && caseStudy.techStack.length > 0 && (
              <div>
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-3">
                  Stack & Deliverables
                </span>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.techStack.map((tech: string, index: number) => (
                    <span
                      key={index}
                      className="px-4 py-2 rounded-full bg-zinc-100 border border-zinc-200/80 text-zinc-800 font-sans text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Visual Showcase Gallery */}
        {caseStudy?.gallery && caseStudy.gallery.length > 0 && (
          <div className="mb-20 border-t border-zinc-200 pt-16">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-zinc-400 mb-8">
              Visual Showcase & Gallery
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {caseStudy.gallery.map((mediaUrl: string, idx: number) => {
                const mediaFit = caseStudy?.mediaFit || project.mediaFit || "cover";
                const fitClassName = mediaFit === "contain" ? "object-contain p-4 bg-zinc-50" : "object-cover";

                return (
                  <div
                    key={idx}
                    className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-zinc-200/90 shadow-md group bg-zinc-100"
                  >
                    <Image
                      src={mediaUrl}
                      alt={`${project.name} Gallery Showcase ${idx + 1}`}
                      fill
                      className={`${fitClassName} transition-transform duration-700 ease-out group-hover:scale-105`}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Project Navigation Footer Bar */}
        <div className="border-t border-b border-zinc-200 py-8 flex justify-between items-center gap-4">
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

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-200 text-xs font-semibold text-zinc-500 hover:text-black hover:border-zinc-400 transition-colors cursor-pointer bg-white no-underline"
          >
            <span>Back to Top</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>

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
