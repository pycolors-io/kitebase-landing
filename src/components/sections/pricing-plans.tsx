import Link from "next/link";
import { Check } from "lucide-react";
import {
  Badge,
  Button,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  cn,
} from "@pycolors/ui";
import { billingLabels, plans, type BillingPeriod } from "@/data/pricing";

const periods: readonly BillingPeriod[] = ["monthly", "yearly"];

function PlanGrid({ period }: { period: BillingPeriod }) {
  return (
    <ul className="kb-hairline-grid md:grid-cols-3">
      {plans.map((plan) => {
        const price = plan.price[period];
        return (
          <li
            key={plan.id}
            className={cn(
              "relative flex flex-col gap-6 p-6 sm:p-8",
              plan.highlighted && "bg-card",
            )}
          >
            {plan.highlighted ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-primary"
              />
            ) : null}
            <div className="grid gap-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold tracking-tight">
                  {plan.name}
                </h3>
                {plan.highlighted ? (
                  <Badge variant="outline" size="sm" className="font-normal">
                    Most popular
                  </Badge>
                ) : null}
              </div>
              <p className="text-sm text-muted-foreground">
                {plan.description}
              </p>
            </div>
            <p className="flex items-baseline gap-1.5">
              <span className="kb-display text-5xl tabular-nums">${price}</span>
              <span className="text-sm text-muted-foreground">
                {price === 0
                  ? "forever"
                  : period === "yearly"
                    ? "per month, billed yearly"
                    : "per month"}
              </span>
            </p>
            <Button
              asChild
              variant={plan.highlighted ? "default" : "outline"}
              className="w-full"
            >
              <Link href={plan.href}>
                {plan.cta}
                <span className="sr-only"> — {plan.name} plan</span>
              </Link>
            </Button>
            <ul className="grid gap-2.5 border-t border-border pt-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

/** Billing period switch built on the PyColors UI Tabs (arrow-key navigation). */
export function PricingPlans() {
  return (
    <Tabs defaultValue="monthly" className="grid gap-8">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <TabsList
          aria-label="Billing period"
          className="border border-border bg-muted"
        >
          {periods.map((period) => (
            <TabsTrigger key={period} value={period} className="min-w-24">
              {billingLabels[period]}
            </TabsTrigger>
          ))}
        </TabsList>
        <span className="text-xs text-muted-foreground">
          Save about 17% yearly
        </span>
      </div>
      {periods.map((period) => (
        <TabsContent key={period} value={period} className="mt-0">
          <PlanGrid period={period} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
