import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@pycolors/ui";
import { FibonacciBackground } from "@/components/signature/fibonacci";
import { hero } from "@/data/home";
import { CodeBlock } from "./code-block";
import { DashboardPanel } from "./dashboard-panel";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="kb-ink kb-overlap relative isolate overflow-hidden"
    >
      <div className="kb-grid-surface">
        <FibonacciBackground />
        <div className="kb-container pt-16 pb-14 text-center sm:pt-24 sm:pb-20">
          <div className="kb-enter grid justify-items-center gap-7">
            <Link
              href={hero.announcement.href}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 py-1 pr-3 pl-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[0.6875rem] text-foreground">
                {hero.announcement.label}
              </span>
              {hero.announcement.text}
              <ArrowRight
                className="size-3 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <h1
              id="hero-title"
              className="kb-display max-w-[16ch] text-[2.75rem] sm:text-6xl lg:text-[5.25rem]"
            >
              {hero.title}{" "}
              <span className="text-primary">{hero.titleAccent}</span>
            </h1>
            <p className="kb-lede max-w-xl">{hero.description}</p>
            <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
              <Button asChild size="lg">
                <Link href={hero.primaryCta.href}>
                  {hero.primaryCta.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={hero.secondaryCta.href}>
                  {hero.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="kb-container kb-enter-late relative pb-2">
        <div className="mx-auto grid max-w-6xl items-end gap-4 lg:grid-cols-[21rem_minmax(0,1fr)]">
          <CodeBlock
            code={hero.snippet.code}
            filename={hero.snippet.filename}
            label="Node.js"
            footer={hero.snippet.response}
            className="kb-panel hidden lg:block"
          />
          <DashboardPanel />
        </div>
      </div>
    </section>
  );
}
