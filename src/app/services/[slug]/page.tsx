import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import { CTABlock } from "@/components/sections/CTABlock";
import { Reveal } from "@/components/motion/Reveal";
import { services, getServiceBySlug } from "@/lib/data/services";
import { getProjectBySlug } from "@/lib/data/portfolio";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = service.relatedProjects
    .map((s) => getProjectBySlug(s))
    .filter(Boolean);

  return (
    <>
      <PageHero
        label={service.shortTitle}
        title={service.title}
        description={service.tagline}
        cta={{ label: "Discuss This Service", href: "/contact" }}
        secondaryCta={{ label: "View Related Work", href: "/portfolio" }}
      />

      {/* Overview */}
      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <SectionHeader label="Overview" title="What this service delivers" />
            <Reveal>
              <p className="prose-editorial text-body-lg">{service.overview}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader label="Benefits" title="Why businesses choose this" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray editorial-border">
            {service.benefits.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 0.08}>
                <div className="bg-white p-8 md:p-10">
                  <h3 className="headline-display text-heading-lg mb-4">{benefit.title}</h3>
                  <p className="prose-editorial">{benefit.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader label="Process" title="How we deliver" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.1}>
                <div>
                  <span className="label-caps text-primary mb-4 block">{step.step}</span>
                  <h3 className="headline-display text-heading-md mb-3">{step.title}</h3>
                  <p className="prose-editorial text-body-sm">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-charcoal text-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Deliverables"
            title="What you receive"
            className="mb-12 [&_h2]:text-white"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.deliverables.map((item, i) => (
              <Reveal key={item} delay={i * 0.05}>
                <div className="flex items-center gap-4 p-4 border border-white/10">
                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-body-sm text-gray">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="bg-surface border-b border-gray">
          <div className="container-editorial section-padding">
            <SectionHeader label="Case Studies" title="Related work" className="mb-16" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((project, i) => (
                project && <PortfolioCard key={project.slug} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Services */}
      <section className="bg-white border-b border-gray">
        <div className="container-editorial py-16">
          <p className="label-caps mb-6">Other Services</p>
          <div className="flex flex-wrap gap-4">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="editorial-border px-6 py-3 text-body-sm font-medium hover:border-primary hover:text-primary transition-all duration-200"
                >
                  {s.title}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CTABlock
        title={`Ready to start your ${service.shortTitle.toLowerCase()} project?`}
      />
    </>
  );
}
