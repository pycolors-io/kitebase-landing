import { steps } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="kb-section"
    >
      <div className="kb-container">
        <SectionHeading
          id="how-it-works-title"
          eyebrow="How it works"
          title={
            <>
              From first event to{" "}
              <span className="kb-mark">trusted pipeline</span> in an afternoon.
            </>
          }
          description="Three steps, the same in development and in production."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col gap-4 bg-background p-6 sm:p-8"
            >
              <span
                className="font-mono text-xs text-primary"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <h3 className="kb-heading text-2xl">{step.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {step.description}
              </p>
              <code className="mt-auto block truncate rounded-md border border-border bg-muted px-3 py-2 font-mono text-xs text-foreground">
                {step.code}
              </code>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
