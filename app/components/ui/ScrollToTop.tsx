"use client";

import { useEffect } from "react";

export default function ScrollToTop() {
  useEffect(() => {
    // Only scroll to top if there is no hash in the URL (e.g. #services)
    if (!window.location.hash) {
      if ((window as any).__lenis) {
        (window as any).__lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }
  }, []);

  return null;
}
