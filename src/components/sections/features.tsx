import { features } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="kb-section border-t border-border"
    >
      <div className="kb-container">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <SectionHeading
            id="features-title"
            eyebrow="Features"
            title="Everything between your product and its consumers."
          />
          <p className="kb-lede max-w-md lg:justify-self-end">
            Kitebase replaces the queue, the retry worker and the replay script
            you would otherwise build and maintain yourself.
          </p>
        </div>
        <ul className="kb-hairline-grid mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex flex-col gap-3 p-6 sm:p-8">
              <span className="mb-2 flex size-9 items-center justify-center rounded-md border border-border bg-muted">
                <Icon className="size-4 text-foreground" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold tracking-tight">
                {title}
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
