import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Schedule a discovery call or send an inquiry to Hyper Meridian Studio.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
