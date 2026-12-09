export type ChangelogEntry = Readonly<{
  version: string;
  date: string;
  title: string;
  summary: string;
  changes: readonly string[];
}>;

export const changelog: readonly ChangelogEntry[] = [
  {
    version: "2.4",
    date: "2026-11-24",
    title: "Schema drafts",
    summary:
      "Propose a schema change as a draft, validate it against the last seven days of traffic, then publish it when the report is clean.",
    changes: [
      "New draft state for schemas, with a traffic compatibility report.",
      "The CLI prints the fields each draft would reject.",
      "Fixed: enum values containing dots are now validated correctly.",
    ],
  },
  {
    version: "2.3",
    date: "2026-10-30",
    title: "Per-destination replay",
    summary:
      "Replay a time window to a single destination without re-delivering to the others.",
    changes: [
      "Replay accepts a destination filter in the API and the dashboard.",
      "Replays appear in the audit log with their window and actor.",
      "Delivery latency percentiles now include replayed events separately.",
    ],
  },
  {
    version: "2.2",
    date: "2026-09-18",
    title: "Python SDK 1.0",
    summary:
      "The Python SDK leaves preview with typed models generated from your schemas and async support.",
    changes: [
      "Generated dataclasses for each published schema.",
      "Async client built on httpx.",
      "Automatic idempotency keys for retried requests.",
    ],
  },
  {
    version: "2.1",
    date: "2026-08-05",
    title: "Signed webhooks",
    summary:
      "Every webhook delivery now carries a signature header, with secret rotation that never drops a request.",
    changes: [
      "HMAC-SHA256 signatures with a timestamp to prevent replay attacks.",
      "Two active secrets during rotation.",
      "Verification helpers in every SDK.",
    ],
  },
];

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
