import type { ReactNode } from "react";

type PageIntroProps = Readonly<{
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
}>;

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="kb-ink kb-grid-surface relative isolate"
    >
      <div className="kb-container grid justify-items-center gap-5 py-20 text-center sm:py-28">
        <p className="kb-eyebrow kb-meta w-full max-w-md">{eyebrow}</p>
        <h1
          id="page-title"
          className="kb-display kb-enter max-w-[18ch] text-[2.5rem] sm:text-6xl"
        >
          {title}
        </h1>
        <p className="kb-lede max-w-xl">{description}</p>
      </div>
    </section>
  );
}
