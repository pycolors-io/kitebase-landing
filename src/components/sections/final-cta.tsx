import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@pycolors/ui";
import { FibonacciBackground } from "@/components/signature/fibonacci";

export function FinalCta({
  primaryHref = "/pricing",
}: {
  primaryHref?: string;
}) {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="kb-ink kb-grid-surface relative isolate overflow-hidden"
    >
      <FibonacciBackground />
      <div className="kb-container grid justify-items-center gap-6 py-24 text-center sm:py-32">
        <p className="kb-eyebrow kb-meta w-full max-w-md">Start in minutes</p>
        <h2
          id="final-cta-title"
          className="kb-display max-w-[18ch] text-4xl sm:text-6xl"
        >
          Ship the event.{" "}
          <span className="text-primary">Kitebase handles the rest.</span>
        </h2>
        <p className="kb-lede max-w-lg">
          Free up to 100,000 events a month. No credit card, no pipeline to run.
        </p>
        <div className="mt-2 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg">
            <Link href={primaryHref}>
              Start for free
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/changelog">Read the changelog</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
