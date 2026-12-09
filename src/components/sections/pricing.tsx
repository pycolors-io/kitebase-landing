import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PricingPlans } from "./pricing-plans";
import { SectionHeading } from "./section-heading";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="kb-section border-t border-border"
    >
      <div className="kb-container">
        <SectionHeading
          id="pricing-title"
          eyebrow="Pricing"
          title="Start free. Pay for the events you send."
          description="Every plan includes typed SDKs, signed webhooks and test mode."
          align="center"
        />
        <div className="mt-12">
          <PricingPlans />
        </div>
        <p className="mt-8 text-center text-sm">
          <Link
            href="/pricing#compare"
            className="inline-flex items-center gap-1 rounded-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Compare every plan
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
