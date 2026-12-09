import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
import { Badge } from "@pycolors/ui";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { changelog, formatDate } from "@/data/changelog";

export const metadata: Metadata = pageMetadata({
  title: "Changelog",
  description: "New features, improvements and fixes shipped to Kitebase.",
  path: "/changelog",
});

export default function ChangelogPage() {
  return (
    <>
      <PageIntro
        eyebrow="Changelog"
        title="What we shipped."
        description="New features, improvements and fixes to the Kitebase API, SDKs and dashboard."
      />
      <section aria-label="Releases" className="kb-section">
        <div className="kb-container max-w-5xl">
          <ol className="grid">
            {changelog.map((entry) => (
              <li
                key={entry.version}
                className="grid gap-4 border-b border-border py-12 first:pt-0 last:border-b-0 md:grid-cols-[12rem_1fr] md:gap-10"
              >
                <div className="flex items-center gap-3 md:sticky md:top-24 md:flex-col md:items-start md:self-start">
                  <time
                    dateTime={entry.date}
                    className="text-sm text-muted-foreground"
                  >
                    {formatDate(entry.date)}
                  </time>
                  <Badge
                    variant="outline"
                    size="sm"
                    className="font-mono font-normal"
                  >
                    v{entry.version}
                  </Badge>
                </div>
                <article
                  aria-labelledby={`release-${entry.version}`}
                  className="grid gap-4"
                >
                  <h2
                    id={`release-${entry.version}`}
                    className="kb-heading text-3xl"
                  >
                    {entry.title}
                  </h2>
                  <p className="kb-lede text-base sm:text-base">
                    {entry.summary}
                  </p>
                  <ul className="grid list-disc gap-2 pl-5 text-sm leading-6 text-muted-foreground marker:text-border-strong">
                    {entry.changes.map((change) => (
                      <li key={change}>{change}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
