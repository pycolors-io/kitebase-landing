export type BillingPeriod = "monthly" | "yearly";

export type Plan = Readonly<{
  id: string;
  name: string;
  description: string;
  price: Record<BillingPeriod, number>;
  cta: string;
  href: string;
  highlighted?: boolean;
  features: readonly string[];
}>;

export const plans: readonly Plan[] = [
  {
    id: "hobby",
    name: "Hobby",
    description: "For side projects and prototypes.",
    price: { monthly: 0, yearly: 0 },
    cta: "Start for free",
    href: "/#developers",
    features: [
      "100k events / month",
      "2 destinations",
      "7-day replay",
      "Community support",
    ],
  },
  {
    id: "team",
    name: "Team",
    description: "For products with paying customers.",
    price: { monthly: 29, yearly: 24 },
    cta: "Start a 14-day trial",
    href: "/#developers",
    highlighted: true,
    features: [
      "5M events / month",
      "Unlimited destinations",
      "30-day replay",
      "Schema review in CI",
      "Email support",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    description: "For high-volume and regulated workloads.",
    price: { monthly: 199, yearly: 166 },
    cta: "Contact sales",
    href: "mailto:sales@kitebase.example",
    features: [
      "50M events / month",
      "90-day replay",
      "Audit log export",
      "SAML SSO",
      "Priority support",
    ],
  },
];

export const billingLabels: Record<BillingPeriod, string> = {
  monthly: "Monthly",
  yearly: "Yearly",
};

type Cell = boolean | string;

export const comparison: readonly {
  group: string;
  rows: readonly { feature: string; values: readonly [Cell, Cell, Cell] }[];
}[] = [
  {
    group: "Usage",
    rows: [
      { feature: "Events per month", values: ["100k", "5M", "50M"] },
      { feature: "Destinations", values: ["2", "Unlimited", "Unlimited"] },
      { feature: "Replay window", values: ["7 days", "30 days", "90 days"] },
      { feature: "Payload retention", values: ["7 days", "30 days", "1 year"] },
    ],
  },
  {
    group: "Developer experience",
    rows: [
      { feature: "Typed SDKs", values: [true, true, true] },
      { feature: "Test mode keys", values: [true, true, true] },
      { feature: "Schema review in CI", values: [false, true, true] },
      { feature: "Transforms", values: [false, true, true] },
    ],
  },
  {
    group: "Security & support",
    rows: [
      { feature: "Signed webhooks", values: [true, true, true] },
      { feature: "Audit log export", values: [false, false, true] },
      { feature: "SAML SSO", values: [false, false, true] },
      { feature: "Support", values: ["Community", "Email", "Priority"] },
    ],
  },
];
