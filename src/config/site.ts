export const siteConfig = {
  name: "Kitebase",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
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
