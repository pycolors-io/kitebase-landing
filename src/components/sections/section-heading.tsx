import type { ReactNode } from "react";
import { cn } from "@pycolors/ui";

type SectionHeadingProps = Readonly<{
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  className?: string;
}>;

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "grid max-w-2xl gap-4",
        align === "center" && "mx-auto justify-items-center text-center",
        className,
      )}
    >
      <p className="kb-eyebrow">{eyebrow}</p>
      <h2 id={id} className="kb-heading text-3xl sm:text-[2.75rem]">
        {title}
      </h2>
      {description ? <p className="kb-lede">{description}</p> : null}
    </div>
  );
}
