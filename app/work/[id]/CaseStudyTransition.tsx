"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";

export default function CaseStudyTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1 w-full max-w-[1240px] mx-auto px-6 pt-36 pb-24 antialiased"
    >
      {children}
    </motion.main>
  );
}
