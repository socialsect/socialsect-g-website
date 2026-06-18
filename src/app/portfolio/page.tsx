import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import { CTABlock } from "@/components/sections/CTABlock";
import { portfolioProjects } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected work from SocialSect , digital growth projects across healthcare, fintech, SaaS, real estate, and e-commerce.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        label="Work"
        title="Projects built for measurable growth"
        description="Each engagement connects strategy to execution to outcomes. Here is a selection of work across industries and service areas."
        cta={{ label: "Start Your Project", href: "/contact" }}
      />

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioProjects.map((project, i) => (
              <PortfolioCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
