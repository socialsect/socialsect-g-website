import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import { CTABlock } from "@/components/sections/CTABlock";
import { Reveal } from "@/components/motion/Reveal";
import { industries, getIndustryBySlug } from "@/lib/data/industries";
import { getServiceBySlug } from "@/lib/data/services";
import { getProjectBySlug } from "@/lib/data/portfolio";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: `${industry.title} Digital Growth`,
    description: industry.shortDescription,
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const relatedServices = industry.relatedServices
    .map((s) => getServiceBySlug(s))
    .filter(Boolean);

  const relatedProjects = industry.relatedProjects
    .map((s) => getProjectBySlug(s))
    .filter(Boolean);

  return (
    <>
      <PageHero
        label={industry.title}
        title={industry.heroHeadline}
        description={industry.shortDescription}
        cta={{ label: "Discuss Your Project", href: "/contact" }}
      />

      {/* Stats */}
      {industry.stats && (
        <section className="bg-white border-b border-gray">
          <div className="container-editorial py-16">
            <div className="grid grid-cols-2 gap-8 max-w-lg">
              {industry.stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.1}>
                  <p className="headline-display text-display-sm text-primary mb-1">{stat.value}</p>
                  <p className="text-body-sm text-gray-dark">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Challenges */}
      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Challenges"
            title={`Digital challenges in ${industry.title.toLowerCase()}`}
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray editorial-border">
            {industry.challenges.map((challenge, i) => (
              <Reveal key={challenge.title} delay={i * 0.08}>
                <div className="bg-white p-8 md:p-10">
                  <h3 className="headline-display text-heading-lg mb-4">{challenge.title}</h3>
                  <p className="prose-editorial">{challenge.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Solutions"
            title="How we help"
            description={`Relevant capabilities for ${industry.title.toLowerCase()} organizations ready to invest in digital growth.`}
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray editorial-border">
            {industry.solutions.map((solution, i) => (
              <Reveal key={solution.title} delay={i * 0.08}>
                <div className="bg-white p-8 md:p-10">
                  <h3 className="headline-display text-heading-lg mb-4">{solution.title}</h3>
                  <p className="prose-editorial">{solution.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-charcoal text-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Services"
            title="Relevant capabilities"
            className="mb-12 [&_h2]:text-white"
          />
          <div className="flex flex-wrap gap-4">
            {relatedServices.map(
              (service) =>
                service && (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="border border-white/20 px-6 py-3 text-body-sm hover:border-primary hover:text-primary transition-all duration-200"
                  >
                    {service.title}
                  </Link>
                )
            )}
          </div>
        </div>
      </section>

      {/* Related Work */}
      {relatedProjects.length > 0 && (
        <section className="bg-surface border-b border-gray">
          <div className="container-editorial section-padding">
            <SectionHeader label="Work" title="Related projects" className="mb-16" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map(
                (project, i) =>
                  project && <PortfolioCard key={project.slug} project={project} index={i} />
              )}
            </div>
          </div>
        </section>
      )}

      {/* Other Industries */}
      <section className="bg-white border-b border-gray">
        <div className="container-editorial py-16">
          <p className="label-caps mb-6">Other Industries</p>
          <div className="flex flex-wrap gap-3">
            {industries
              .filter((i) => i.slug !== industry.slug)
              .slice(0, 8)
              .map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="editorial-border px-4 py-2 text-body-sm hover:border-primary hover:text-primary transition-all duration-200"
                >
                  {ind.title}
                </Link>
              ))}
            <Link
              href="/industries"
              className="px-4 py-2 text-body-sm text-primary hover:underline"
            >
              View all →
            </Link>
          </div>
        </div>
      </section>

      <CTABlock
        title={`Ready to grow your ${industry.title.toLowerCase()} business?`}
        description="Schedule a consultation. We will review your digital presence and identify the highest-impact opportunities in your market."
      />
    </>
  );
}
