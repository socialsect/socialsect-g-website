import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { CTABlock } from "@/components/sections/CTABlock";
import { industries } from "@/lib/data/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "SocialSect serves healthcare, legal, real estate, fintech, SaaS, e-commerce, and more with industry-specific digital growth strategies.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Digital growth tailored to your market"
        description="Industry context shapes compliance requirements, buyer behavior, and competitive dynamics. We bring sector-specific experience to every engagement."
        cta={{ label: "Discuss Your Industry", href: "/contact" }}
      />

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industries.map((industry, i) => (
              <IndustryCard key={industry.slug} industry={industry} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
