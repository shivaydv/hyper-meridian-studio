import Link from "next/link";
import Header from "./components/layout/Header";
import config from "@/config.json";

export const metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for could not be found on Hyper Meridian Studio.",
};

export default function NotFound() {
  return (
    <div className="bg-white text-black min-h-screen flex flex-col items-center justify-between w-full">
      <Header />

      <main
        className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-40 pb-20 max-w-[720px] w-full box-border my-auto"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px, 80px 80px",
        }}
      >
        {/* Red Badge */}
        <span className="font-sans font-bold text-xs tracking-wider text-[var(--color-red)] mb-5 inline-block">
          ( 404 ERROR )
        </span>

        {/* Headline */}
        <h1 className="font-heading text-4xl sm:text-6xl font-bold leading-tight tracking-tight text-black mb-5">
          Page lost in outer meridian.
        </h1>

        {/* Description */}
        <p className="font-sans text-base sm:text-lg leading-relaxed text-zinc-600 mb-10 max-w-[520px]">
          The page or route you are looking for has been moved, renamed, or no longer exists. Return to our homepage or get in touch.
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-3.5 flex-wrap justify-center mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-black text-white no-underline font-sans text-sm font-semibold shadow-md hover:bg-zinc-800 transition-all duration-200"
          >
            ← Return to Home
          </Link>

          <a
            href={config.calLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-zinc-100 text-black no-underline font-sans text-sm font-semibold border border-black/10 hover:bg-zinc-200 transition-all duration-200"
          >
            Schedule a Call
          </a>
        </div>

        {/* Quick Links */}
        <div className="pt-8 border-t border-black/10 w-full max-w-[400px]">
          <span className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-4">
            Quick Navigation
          </span>
          <div className="flex justify-center gap-5 text-sm font-sans font-medium text-zinc-700">
            <Link href="/#work" className="hover:text-black transition-colors no-underline">
              Selected Work
            </Link>
            <Link href="/#services" className="hover:text-black transition-colors no-underline">
              Services
            </Link>
            <Link href="/contact" className="hover:text-black transition-colors no-underline">
              Contact
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
