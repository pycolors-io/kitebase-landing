import type { Metadata } from "next";
import { Developers } from "@/components/sections/developers";
import { Faq } from "@/components/sections/faq";
import { Features } from "@/components/sections/features";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Observability } from "@/components/sections/observability";
import { Pricing } from "@/components/sections/pricing";

export const metadata: Metadata = {
  title: { absolute: "Kitebase — The event API for product teams" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <Developers />
      <Observability />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
