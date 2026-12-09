/* Illustrative values for the product previews. They describe a sample
   workspace, not real usage. */
export const dashboardStats = [
  { label: "Events today", value: "1.28M", delta: "+4.1%" },
  { label: "p95 delivery", value: "212 ms", delta: "−18 ms" },
  { label: "Failure rate", value: "0.02%", delta: "stable" },
] as const;

export const throughput = [
  38, 42, 40, 47, 52, 49, 55, 61, 58, 64, 70, 66, 72, 78, 74, 81, 86, 83, 90,
  88, 94, 91, 97, 102,
] as const;

export const recentEvents = [
  {
    name: "invoice.paid",
    destination: "warehouse",
    status: "Delivered",
    latency: "184 ms",
  },
  {
    name: "user.signed_up",
    destination: "crm-webhook",
    status: "Delivered",
    latency: "96 ms",
  },
  {
    name: "plan.changed",
    destination: "billing-queue",
    status: "Retrying",
    latency: "—",
  },
  {
    name: "export.ready",
    destination: "notifications",
    status: "Delivered",
    latency: "141 ms",
  },
] as const;

export const destinations = [
  { name: "Warehouse", kind: "Batch · every 5 min", success: 99.98 },
  { name: "CRM webhook", kind: "HTTPS", success: 99.91 },
  { name: "Billing queue", kind: "Queue", success: 99.4 },
  { name: "Notifications", kind: "HTTPS", success: 99.99 },
] as const;

export const deliverySeries = [
  99.2, 99.4, 99.3, 99.6, 99.5, 99.7, 99.8, 99.6, 99.8, 99.9, 99.7, 99.9, 99.95,
  99.9,
] as const;
