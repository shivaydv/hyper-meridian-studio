import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hyper Meridian Studio",
    short_name: "Hyper Meridian",
    description:
      "Award-caliber digital product studio founded by Shiva Yadav. Specializing in high-performance Next.js web applications, interactive 3D website design, GSAP animations, and bespoke digital experiences.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
