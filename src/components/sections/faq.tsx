import { Plus } from "lucide-react";
import { faqs } from "@/data/home";
import { SectionHeading } from "./section-heading";

type FaqProps = Readonly<{
  items?: readonly { question: string; answer: string }[];
}>;

export function Faq({ items = faqs }: FaqProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="kb-section border-t border-border"
    >
      <div className="kb-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="Questions, answered."
          description="Anything else? The changelog lists every change we ship."
        />
        <div className="border-t border-border">
          {items.map((item) => (
            <details
              key={item.question}
              name="faq"
              className="kb-faq group border-b border-border"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-sm py-5 text-left text-base font-medium">
                {item.question}
                <Plus
                  className="kb-faq-icon size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-sm leading-6 text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
