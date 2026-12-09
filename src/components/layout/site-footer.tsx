import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FibonacciDrawing } from "@/components/signature/fibonacci";
import { Logo } from "./logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Observability", href: "/#observability" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "SDKs", href: "/#developers" },
      { label: "Changelog", href: "/changelog" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Plans",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Compare plans", href: "/pricing#compare" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="kb-container grid gap-12 py-16 md:grid-cols-[1.3fr_2fr]">
        <div className="relative max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            The event API for product teams. A fictional product presented by a
            free PyColors template.
          </p>
          <div
            aria-hidden="true"
            className="mt-8 h-16 w-28 overflow-hidden [mask-image:linear-gradient(120deg,#000_40%,transparent)]"
          >
            <FibonacciDrawing className="h-auto w-16 translate-x-6 rotate-90" />
          </div>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-8 sm:grid-cols-3"
        >
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="kb-eyebrow">{column.title}</h2>
              <ul className="mt-4 grid gap-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="kb-container flex flex-col gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kitebase. Fictional product, sample content.</p>
          <p>
            Built with{" "}
            <a
              href={siteConfig.pycolors.ui}
              className="rounded-sm text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
            >
              PyColors UI
            </a>{" "}
            — need auth, billing and a dashboard?{" "}
            <a
              href={siteConfig.pycolors.starterPro}
              className="inline-flex items-center gap-0.5 rounded-sm text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
            >
              See Starter Pro
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
