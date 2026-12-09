import { cn } from "@pycolors/ui";

/** Light-weight highlighting: strings and a few keywords only. */
const TOKEN =
  /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|const|await|new|curl)\b)/g;

function highlight(code: string) {
  return code.split(TOKEN).map((part, index) => {
    if (!part) return null;
    if (/^["']/.test(part)) {
      return (
        <span key={index} className="text-kb-code-string">
          {part}
        </span>
      );
    }
    if (/^(import|from|const|await|new|curl)$/.test(part)) {
      return (
        <span key={index} className="text-kb-code-key">
          {part}
        </span>
      );
    }
    return part;
  });
}

type CodeBlockProps = Readonly<{
  code: string;
  filename: string;
  label?: string;
  footer?: string;
  className?: string;
}>;

export function CodeBlock({
  code,
  filename,
  label,
  footer,
  className,
}: CodeBlockProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-kb-code",
        className,
      )}
    >
      <figcaption className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </span>
        <span className="font-mono text-xs text-kb-code-muted">
          {label ? <span className="sr-only">{label} example: </span> : null}
          {filename}
        </span>
      </figcaption>
      <pre
        tabIndex={0}
        className="kb-code overflow-x-auto px-4 py-4 focus-visible:outline-offset-[-2px]"
      >
        <code>{highlight(code)}</code>
      </pre>
      {footer ? (
        <p className="flex items-center gap-2 border-t border-border px-4 py-2.5 font-mono text-xs text-kb-code-muted">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-success"
          />
          {footer}
        </p>
      ) : null}
    </figure>
  );
}
