import { Activity, Circle } from "lucide-react";
import {
  Badge,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  cn,
} from "@pycolors/ui";
import { dashboardStats, recentEvents, throughput } from "@/data/dashboard";

function ThroughputChart() {
  const max = Math.max(...throughput);
  return (
    <div className="flex h-24 items-end gap-[3px]" aria-hidden="true">
      {throughput.map((value, index) => (
        <span
          key={index}
          className={cn(
            "flex-1 rounded-[2px]",
            index === throughput.length - 1 ? "bg-primary" : "bg-foreground/15",
          )}
          style={{ height: `${(value / max) * 100}%` }}
        />
      ))}
    </div>
  );
}

/** Product preview composed from @pycolors/ui primitives. Sample data only. */
export function DashboardPanel({ className }: { className?: string }) {
  return (
    <Card
      className={cn("kb-panel gap-0 overflow-hidden p-0 text-left", className)}
      role="group"
      aria-label="Kitebase dashboard preview with sample data"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <Activity
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="truncate text-sm font-medium">
            acme-production{" "}
            <span className="text-muted-foreground">/ events</span>
          </p>
        </div>
        <Badge variant="outline" size="sm" className="gap-1.5 font-normal">
          <Circle
            className="size-1.5 fill-success text-success"
            aria-hidden="true"
          />
          Healthy
        </Badge>
      </div>

      <dl className="grid grid-cols-3 border-b border-border">
        {dashboardStats.map((stat) => (
          <div
            key={stat.label}
            className="grid gap-1 border-r border-border px-4 py-4 last:border-r-0 sm:px-5"
          >
            <dt className="truncate text-xs text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="text-lg font-semibold tracking-tight tabular-nums sm:text-xl">
              {stat.value}
            </dd>
            <dd className="text-xs text-muted-foreground tabular-nums">
              {stat.delta}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-0 lg:grid-cols-[1fr_1.35fr]">
        <div className="border-b border-border px-4 py-4 sm:px-5 lg:border-r lg:border-b-0">
          <div className="mb-3 flex items-baseline justify-between">
            <p className="text-xs font-medium">Throughput</p>
            <p className="text-xs text-muted-foreground">last 24 h</p>
          </div>
          <ThroughputChart />
        </div>
        <div className="px-2 py-2 sm:px-3">
          <Table className="text-xs [&_td]:px-2 [&_td]:py-2 [&_th]:h-8 [&_th]:px-2">
            <caption className="sr-only">Recent deliveries</caption>
            <TableHeader className="bg-transparent">
              <TableRow className="hover:bg-transparent">
                <TableHead>Event</TableHead>
                <TableHead className="hidden sm:table-cell">
                  Destination
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Latency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentEvents.map((event) => (
                <TableRow key={event.name} className="hover:bg-transparent">
                  <TableCell className="font-mono text-foreground">
                    {event.name}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {event.destination}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 rounded-full",
                          event.status === "Delivered"
                            ? "bg-success"
                            : "bg-warning",
                        )}
                      />
                      {event.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {event.latency}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  );
}
