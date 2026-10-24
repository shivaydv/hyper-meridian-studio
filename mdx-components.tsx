import type { MDXComponents } from "mdx/types";
import Image, { ImageProps } from "next/image";
import Link from "next/link";

// This file is required to use MDX in App Router with @next/mdx.
// Styling is delegated to @tailwindcss/typography (the prose plugin).
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    a: ({ href, children, ...props }) => {
      const isInternal = href && (href.startsWith("/") || href.startsWith("#"));
      if (isInternal) {
        return (
          <Link href={href} {...props}>
            {children}
          </Link>
        );
      }
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    },
    img: (props) => (
      <Image
        sizes="(max-width: 768px) 100vw, 760px"
        style={{ width: "100%", height: "auto", borderRadius: "10px" }}
        {...(props as ImageProps)}
      />
    ),
  };
}
