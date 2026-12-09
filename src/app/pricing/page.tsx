import type { Metadata } from "next";
import { pageMetadata } from "@/config/metadata";
import { Check, Minus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@pycolors/ui";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { PricingPlans } from "@/components/sections/pricing-plans";
import { SectionHeading } from "@/components/sections/section-heading";
import { faqs } from "@/data/home";
import { comparison, plans } from "@/data/pricing";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Kitebase plans for every stage: a free Hobby plan, Team for products with customers and Scale for high-volume workloads.",
  path: "/pricing",
});

function Value({ value }: { value: boolean | string }) {
  if (typeof value === "string") return <span>{value}</span>;
  return value ? (
    <>
      <Check className="inline size-4 text-primary" aria-hidden="true" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <Minus
        className="inline size-4 text-muted-foreground/60"
        aria-hidden="true"
      />
      <span className="sr-only">Not included</span>
    </>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageIntro
        eyebrow="Pricing"
        title="Simple plans that grow with your traffic."
        description="Start on the free Hobby plan. Upgrade when your product has customers who depend on its events."
      />

      <section
        id="plans"
        aria-labelledby="plans-title"
        className="pt-14 pb-20 sm:pt-16 sm:pb-28"
      >
        <div className="kb-container">
          <h2 id="plans-title" className="sr-only">
            Plans
          </h2>
          <PricingPlans />
        </div>
      </section>

      <section
        id="compare"
        aria-labelledby="compare-title"
        className="kb-section border-t border-border"
      >
        <div className="kb-container">
          <SectionHeading
            id="compare-title"
            eyebrow="Compare"
            title="Every plan, side by side."
          />
          <div className="mt-12">
            <Table className="text-xs sm:text-sm [&_td]:px-2.5 [&_th]:px-2.5 sm:[&_td]:px-4 sm:[&_th]:px-4">
              <caption className="sr-only">Plan comparison</caption>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[40%]">Feature</TableHead>
                  {plans.map((plan) => (
                    <TableHead key={plan.id} className="text-foreground">
                      {plan.name}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              {comparison.map((group) => (
                <TableBody key={group.group}>
                  <TableRow className="bg-muted/40 hover:bg-muted/40">
                    <TableHead
                      scope="rowgroup"
                      colSpan={4}
                      className="kb-eyebrow h-9 text-foreground"
                    >
                      {group.group}
                    </TableHead>
                  </TableRow>
                  {group.rows.map((row) => (
                    <TableRow
                      key={row.feature}
                      className="hover:bg-transparent"
                    >
                      <TableHead
                        scope="row"
                        className="font-normal text-foreground"
                      >
                        {row.feature}
                      </TableHead>
                      {row.values.map((value, index) => (
                        <TableCell
                          key={plans[index]?.id}
                          className="tabular-nums"
                        >
                          <Value value={value} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              ))}
            </Table>
          </div>
        </div>
      </section>

      <Faq items={faqs.slice(2)} />
      <FinalCta primaryHref="#plans" />
    </>
  );
}
