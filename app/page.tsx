"use client";

// Active Sections & Layout
import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import Philosophy from "./components/sections/Philosophy";
import Services from "./components/sections/Services";
import Work from "./components/sections/Work";
import Footer from "./components/layout/Footer";
import SmoothScroll from "./components/ui/SmoothScroll";
import ScrollToTop from "./components/ui/ScrollToTop";

export default function Home() {
  return (
    <SmoothScroll>
      <>
        {/* Main Content Wrapper */}
        <div id="main-content" style={{ position: "relative", zIndex: 1, backgroundColor: "var(--color-white)" }}>
          <Header />
          <main>
            <Hero />
            <Work />
            <Services />
            <Philosophy />
          </main>
        </div>
        <Footer />
        <ScrollToTop />
      </>
    </SmoothScroll>
  );
}
