"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";

export default function CaseStudyTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex-1 w-full max-w-[1240px] mx-auto px-6 pt-36 pb-24 antialiased"
    >
      {children}
    </motion.main>
  );
}
