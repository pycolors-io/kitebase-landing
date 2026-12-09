import type { Metadata } from "next";
import { alt as imageAlt, size as imageSize } from "@/app/opengraph-image";
import { siteConfig } from "./site";

/**
 * Next.js replaces nested metadata objects per segment, so every page restates
 * the shared Open Graph and Twitter fields with its own title, description and
 * URL, including the generated share images (which would otherwise only reach
 * the home page). Paths resolve against `metadataBase` (the public site URL).
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: `/${string}`;
}): Metadata {
  const socialTitle = path === "/" ? title : `${title} · ${siteConfig.name}`;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url: path,
      title: socialTitle,
      description,
      images: [{ url: "/opengraph-image", alt: imageAlt, ...imageSize }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: "/twitter-image", alt: imageAlt }],
    },
  };
}
