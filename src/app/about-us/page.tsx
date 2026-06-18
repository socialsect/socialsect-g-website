import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABlock } from "@/components/sections/CTABlock";
import { Reveal } from "@/components/motion/Reveal";
import { aboutStory, values, team, whyClients } from "@/lib/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the SocialSect team and learn about the people, values, and culture behind our digital growth partnerships.",
};

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title="The people behind the work"
        description="We are strategists, designers, engineers, and growth specialists united by one belief , digital should drive measurable business growth."
        secondaryCta={{ label: "About the Company", href: "/about-company" }}
      />

      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <Reveal>
              <h2 className="headline-display text-display-sm md:text-display-md">
                {aboutStory.headline}
              </h2>
            </Reveal>
            <div className="space-y-6">
              {aboutStory.content.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <p className="prose-editorial text-body-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader label="Values" title="What guides our work" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray editorial-border">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <div className="bg-white p-8 md:p-12">
                  <h3 className="headline-display text-heading-lg mb-4">{value.title}</h3>
                  <p className="prose-editorial">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader label="Team" title="Meet our leadership" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.08}>
                <div className="editorial-border bg-white p-8 h-full">
                  <div className="w-16 h-16 bg-surface rounded-full mb-6 flex items-center justify-center">
                    <span className="font-headline text-xl text-primary">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <h3 className="font-body font-medium text-body-md text-charcoal">{member.name}</h3>
                  <p className="text-body-sm text-primary mb-4">{member.role}</p>
                  <p className="prose-editorial text-body-sm">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Why Clients Work With Us"
            title="Partnership that compounds"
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
            <Link href="/about-company" className="link-underline text-body-md font-medium">
              Learn about the company →
            </Link>
          </Reveal>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
