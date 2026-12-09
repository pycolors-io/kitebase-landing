import type { LucideIcon } from "lucide-react";
import {
  FileCode2,
  Fingerprint,
  GitBranch,
  History,
  Route,
  ScrollText,
} from "lucide-react";

export const hero = {
  announcement: {
    label: "Kitebase 2.4",
    text: "Schema drafts",
    href: "/changelog",
  },
  title: "Product events,",
  titleAccent: "delivered like infrastructure.",
  description:
    "Kitebase ingests, validates and routes events from every service in your product. Typed schemas, per-destination retries and replay — one API, no pipeline to maintain.",
  primaryCta: { label: "Start for free", href: "/pricing" },
  secondaryCta: { label: "Explore the API", href: "/#developers" },
  snippet: {
    filename: "billing/webhook.ts",
    code: `await kitebase.track("invoice.paid", {
  accountId: "acc_8f2k",
  amount: 4900,
  currency: "eur",
}, {
  idempotencyKey: invoice.id,
});`,
    response: "202 Accepted · evt_3kq9 · 41 ms",
  },
} as const;

export type Step = Readonly<{
  number: string;
  title: string;
  description: string;
  code: string;
}>;

export const steps: readonly Step[] = [
  {
    number: "01",
    title: "Describe the event",
    description:
      "Declare each event once as a versioned schema. Kitebase generates typed clients so a renamed field fails in CI, not in production.",
    code: "kitebase schema push ./events",
  },
  {
    number: "02",
    title: "Send it from anywhere",
    description:
      "Call one HTTPS endpoint or an SDK from your API, workers and edge functions. Idempotency keys make retries safe by default.",
    code: "kitebase.track('invoice.paid', data)",
  },
  {
    number: "03",
    title: "Route, observe, replay",
    description:
      "Fan events out to warehouses, webhooks and queues. Inspect each delivery and replay any time window after a downstream fix.",
    code: "kitebase replay --since 2h",
  },
];

export type Feature = Readonly<{
  icon: LucideIcon;
  title: string;
  description: string;
}>;

export const features: readonly Feature[] = [
  {
    icon: FileCode2,
    title: "Typed schemas",
    description:
      "Versioned event contracts with generated TypeScript and Python types. Breaking changes are flagged before they merge.",
  },
  {
    icon: Fingerprint,
    title: "Idempotent ingestion",
    description:
      "Every request accepts an idempotency key. Duplicates are acknowledged and dropped, never double-counted.",
  },
  {
    icon: Route,
    title: "Destinations",
    description:
      "Route to webhooks, queues and warehouses with filters and transforms defined next to the schema.",
  },
  {
    icon: GitBranch,
    title: "Retries with backoff",
    description:
      "Each destination retries independently, so a slow consumer never delays the others.",
  },
  {
    icon: History,
    title: "Replay",
    description:
      "Re-deliver any time window to one destination after a fix, with the original payloads and ordering.",
  },
  {
    icon: ScrollText,
    title: "Audit log",
    description:
      "Schema changes, key rotations and replays are recorded with the actor, the time and the diff.",
  },
];

export const snippets = [
  {
    value: "node",
    label: "Node.js",
    filename: "track.ts",
    code: `import { Kitebase } from "@kitebase/node";

const kitebase = new Kitebase(process.env.KITEBASE_KEY);

await kitebase.track("invoice.paid", {
  accountId: "acc_8f2k",
  amount: 4900,
  currency: "eur",
}, { idempotencyKey: invoice.id });`,
  },
  {
    value: "python",
    label: "Python",
    filename: "track.py",
    code: `from kitebase import Kitebase

kitebase = Kitebase(os.environ["KITEBASE_KEY"])

kitebase.track(
    "invoice.paid",
    {"account_id": "acc_8f2k", "amount": 4900, "currency": "eur"},
    idempotency_key=invoice.id,
)`,
  },
  {
    value: "curl",
    label: "cURL",
    filename: "terminal",
    code: `curl https://api.kitebase.example/v1/events \\
  -H "Authorization: Bearer $KITEBASE_KEY" \\
  -H "Idempotency-Key: inv_2041" \\
  -d '{
    "event": "invoice.paid",
    "data": { "account_id": "acc_8f2k", "amount": 4900 }
  }'`,
  },
] as const;

export const developerPoints = [
  "REST API with OpenAPI 3.1 description",
  "SDKs for Node.js, Python and Go",
  "Test mode keys and a local event inspector",
  "Signed webhooks with rotating secrets",
] as const;

export const faqs = [
  {
    question: "Is Kitebase a real product?",
    answer:
      "No. Kitebase is a fictional API platform used to demonstrate this free PyColors landing page template. Replace the copy, data and links in src/data with your own product.",
  },
  {
    question: "How is an event different from a log line?",
    answer:
      "An event has a schema, an owner and consumers that depend on it. Kitebase validates every event against its schema at ingestion and rejects payloads that do not match.",
  },
  {
    question: "What happens when a destination is down?",
    answer:
      "Deliveries to that destination are retried with exponential backoff for up to 72 hours. Other destinations are unaffected, and you can replay the window once it recovers.",
  },
  {
    question: "Can I keep data in a specific region?",
    answer:
      "Workspaces are pinned to one region at creation. Events, payload storage and replays stay in that region.",
  },
  {
    question: "Do you offer a free plan?",
    answer:
      "The Hobby plan is free and includes 100,000 events per month, two destinations and seven days of replay.",
  },
] as const;
