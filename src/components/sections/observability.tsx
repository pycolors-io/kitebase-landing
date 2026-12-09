import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  cn,
} from "@pycolors/ui";
import { deliverySeries, destinations } from "@/data/dashboard";
import { SectionHeading } from "./section-heading";

function DeliveryChart() {
  const width = 480;
  const height = 160;
  const min = 99;
  const max = 100;
  const points = deliverySeries.map((value, index) => {
    const x = (index / (deliverySeries.length - 1)) * width;
    const y = height - ((value - min) / (max - min)) * height;
    return [x, y] as const;
  });
  const line = points
    .map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`)
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-40 w-full overflow-visible"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {[0.25, 0.5, 0.75].map((ratio) => (
        <line
          key={ratio}
          x1="0"
          x2={width}
          y1={height * ratio}
          y2={height * ratio}
          className="stroke-border"
          strokeDasharray="2 4"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path
        d={`${line} L${width} ${height} L0 ${height} Z`}
        className="fill-primary/10"
      />
      <path
        d={line}
        fill="none"
        className="stroke-primary"
        strokeWidth="1.75"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Observability() {
  return (
    <section
      id="observability"
      aria-labelledby="observability-title"
      className="kb-section"
    >
      <div className="kb-container">
        <SectionHeading
          id="observability-title"
          eyebrow="Observability"
          title={
            <>
              See every delivery,{" "}
              <span className="kb-mark">not just every request.</span>
            </>
          }
          description="Success rates, latency and retries per destination, with the payload one click away."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <Card className="kb-panel">
            <CardHeader className="flex flex-row items-start justify-between gap-4 p-5 pb-2 sm:p-6 sm:pb-2">
              <div className="grid gap-1">
                <CardTitle className="text-sm font-medium">
                  Delivery success
                </CardTitle>
                <p className="text-3xl font-semibold tracking-tight tabular-nums">
                  99.90%
                </p>
              </div>
              <Badge variant="muted" size="sm" className="font-normal">
                Sample data · 14 days
              </Badge>
            </CardHeader>
            <CardContent className="p-5 pt-4 sm:p-6 sm:pt-4">
              <DeliveryChart />
              <p className="sr-only">
                Delivery success rose from 99.2% to about 99.9% over the last 14
                days.
              </p>
            </CardContent>
          </Card>

          <Card className="kb-panel">
            <CardHeader className="p-5 pb-3 sm:p-6 sm:pb-3">
              <CardTitle className="text-sm font-medium">
                Destinations
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="divide-y divide-border border-t border-border">
                {destinations.map((destination) => (
                  <li
                    key={destination.name}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {destination.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {destination.kind}
                      </p>
                    </div>
                    <span className="flex items-center gap-2 text-sm tabular-nums">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 rounded-full",
                          destination.success >= 99.9
                            ? "bg-success"
                            : "bg-warning",
                        )}
                      />
                      {destination.success.toFixed(2)}%
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
