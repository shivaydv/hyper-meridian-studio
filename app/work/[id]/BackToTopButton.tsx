"use client";

export default function BackToTopButton() {
  return (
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
  );
}
