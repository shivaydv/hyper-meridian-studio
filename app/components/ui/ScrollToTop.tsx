"use client";

import { useEffect } from "react";

export default function ScrollToTop() {
  useEffect(() => {
    // Scroll to the very top on mount instantly
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return null;
}
