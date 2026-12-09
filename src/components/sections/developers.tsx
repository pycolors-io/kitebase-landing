import { Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@pycolors/ui";
import { developerPoints, snippets } from "@/data/home";
import { CodeBlock } from "./code-block";
import { SectionHeading } from "./section-heading";

export function Developers() {
  return (
    <section
      id="developers"
      aria-labelledby="developers-title"
      className="kb-ink kb-section kb-grid-surface relative"
    >
      <div className="kb-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            id="developers-title"
            eyebrow="For developers"
            title="One call. Every language your services speak."
            description="Send the same event from a Node.js API, a Python worker or a shell script. Every SDK shares the same retries, timeouts and idempotency rules."
          />
          <ul className="mt-8 grid gap-3">
            {developerPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <Tabs defaultValue={snippets[0].value} className="min-w-0">
          <TabsList
            aria-label="SDK language"
            className="border border-border bg-card"
          >
            {snippets.map((snippet) => (
              <TabsTrigger
                key={snippet.value}
                value={snippet.value}
                className="text-muted-foreground data-[state=active]:bg-muted data-[state=active]:shadow-none"
              >
                {snippet.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {snippets.map((snippet) => (
            <TabsContent
              key={snippet.value}
              value={snippet.value}
              className="mt-3"
            >
              <CodeBlock
                code={snippet.code}
                filename={snippet.filename}
                label={snippet.label}
                className="kb-panel"
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
