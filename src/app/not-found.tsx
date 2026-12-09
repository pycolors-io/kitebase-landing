import Link from "next/link";
import { Button } from "@pycolors/ui";

export default function NotFound() {
  return (
    <section
      aria-labelledby="page-title"
      className="kb-ink kb-grid-surface relative isolate"
    >
      <div className="kb-container grid justify-items-center gap-5 py-28 text-center sm:py-40">
        <p className="kb-eyebrow kb-meta w-full max-w-xs">404</p>
        <h1 id="page-title" className="kb-display text-5xl sm:text-6xl">
          This page was not delivered.
        </h1>
        <p className="kb-lede max-w-md">
          The link may be outdated. Head back to the home page or browse the
          changelog.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/changelog">Changelog</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
