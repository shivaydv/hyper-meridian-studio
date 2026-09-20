import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore the archive of digital products, e-commerce flagships, and web applications engineered by Hyper Meridian Studio.",
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
