import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABlock } from "@/components/sections/CTABlock";
import { Reveal } from "@/components/motion/Reveal";
import {
  mission,
  aboutProcess,
  companyOverview,
  companyFacts,
  whyClients,
} from "@/lib/data/about";

export const metadata: Metadata = {
  title: "About the Company",
  description:
    "Learn how SocialSect operates , our mission, process, capabilities, and the business principles behind our digital growth partnerships.",
};

export default function AboutCompanyPage() {
  return (
    <>
      <PageHero
        label="About the Company"
        title="Strategy. Execution. Accountability."
        description="SocialSect is a digital growth partner for businesses that need more than deliverables , they need measurable results."
        secondaryCta={{ label: "About Us", href: "/about-us" }}
      />

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center">
              <p className="label-caps mb-6">{mission.headline}</p>
              <p className="headline-display text-display-sm md:text-display-md text-charcoal">
                {mission.statement}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <Reveal>
              <h2 className="headline-display text-display-sm md:text-display-md">
                {companyOverview.headline}
              </h2>
            </Reveal>
            <div className="space-y-6">
              {companyOverview.content.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <p className="prose-editorial text-body-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader label="At a Glance" title="Company overview" className="mb-16" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {companyFacts.map((fact, i) => (
              <Reveal key={fact.label} delay={i * 0.06}>
                <div className="editorial-border bg-white p-6 md:p-8 h-full">
                  <p className="label-caps mb-3">{fact.label}</p>
                  <p className="headline-display text-heading-md">{fact.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="How We Work"
            title="Our approach to every engagement"
            className="mb-16 [&_h2]:text-white"
          />
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {aboutProcess.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <div>
                  <span className="label-caps text-primary mb-4 block">{step.step}</span>
                  <h3 className="headline-display text-heading-md text-white mb-3">{step.title}</h3>
                  <p className="text-body-sm text-gray leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="What We Deliver"
            title="Full-capability growth partnerships"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyClients.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="editorial-border bg-white p-8 md:p-10">
                  <h3 className="headline-display text-heading-lg mb-4">{item.title}</h3>
                  <p className="prose-editorial">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href="/about-us" className="link-underline text-body-md font-medium">
              Meet the team →
            </Link>
          </Reveal>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
