import Link from "next/link";
import { cn } from "@pycolors/ui";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("size-5", className)}
    >
      <path
        d="M12 2.5 20.5 12 12 21.5 3.5 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 2.5v19M3.5 12h17"
        stroke="var(--primary)"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 rounded-md text-[0.9375rem] font-semibold tracking-tight text-foreground",
        className,
      )}
    >
      <LogoMark />
      <span>Kitebase</span>
    </Link>
  );
}
