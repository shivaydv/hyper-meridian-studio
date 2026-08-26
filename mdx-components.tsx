import type { MDXComponents } from "mdx/types";
import Image, { ImageProps } from "next/image";

// This file is required to use MDX in `app` directory.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Allows customizing built-in components, e.g. to add styling.
    h1: ({ children }) => (
      <h1 style={{ fontSize: "clamp(2rem, 3vw, 2.5rem)", fontFamily: "var(--font-heading)", fontWeight: 600, marginBottom: "24px", color: "var(--color-black)" }}>
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 style={{ fontSize: "1.75rem", fontFamily: "var(--font-heading)", fontWeight: 500, marginTop: "40px", marginBottom: "16px", color: "var(--color-black)" }}>
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 style={{ fontSize: "1.25rem", fontFamily: "var(--font-heading)", fontWeight: 500, marginTop: "24px", marginBottom: "12px", color: "var(--color-black)" }}>
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem", lineHeight: 1.7, color: "#444", marginBottom: "20px" }}>
        {children}
      </p>
    ),
    a: ({ children, href }) => (
      <a href={href} style={{ color: "var(--color-red)", textDecoration: "underline" }}>
        {children}
      </a>
    ),
    ul: ({ children }) => (
      <ul style={{ paddingLeft: "24px", marginBottom: "20px", fontFamily: "var(--font-body)", lineHeight: 1.7, color: "#444" }}>
        {children}
      </ul>
    ),
    li: ({ children }) => (
      <li style={{ marginBottom: "8px" }}>
        {children}
      </li>
    ),
    ...components,
  };
}
