import { resolveSiteUrl } from "./site-url";

// Each variable is read explicitly so Next.js can inline NEXT_PUBLIC_APP_URL.
const siteUrl = resolveSiteUrl({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
});

if (
  siteUrl.source === "default" &&
  process.env.NODE_ENV === "production" &&
  typeof window === "undefined"
) {
  console.warn(
    "[kitebase] NEXT_PUBLIC_APP_URL is not set: canonical URLs, Open Graph, robots.txt and sitemap.xml will use http://localhost:3000. Set it to your public domain before deploying.",
  );
}

export const siteConfig = {
  name: "Kitebase",
  url: siteUrl.url,
  description:
    "Kitebase is the event API for product teams: typed schemas, reliable delivery and replay for every product event.",
  nav: [
    { label: "Features", href: "/#features" },
    { label: "Developers", href: "/#developers" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "/changelog" },
  ],
  pycolors: {
    starterPro: "https://pycolors.io/starters/pro",
    ui: "https://pycolors.io/ui",
  },
} as const;
