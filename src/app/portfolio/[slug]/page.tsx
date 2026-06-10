import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTABlock } from "@/components/sections/CTABlock";
import { Reveal } from "@/components/motion/Reveal";
import { portfolioProjects, getProjectBySlug } from "@/lib/data/portfolio";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <PageHero
        label={`${project.industry} · ${project.year}`}
        title={project.title}
        description={project.tagline}
        cta={{ label: "Start a Similar Project", href: "/contact" }}
      />

      {/* Meta */}
      <section className="bg-white border-b border-gray">
        <div className="container-editorial py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="label-caps mb-2">Client</p>
              <p className="text-body-md font-medium">{project.client}</p>
            </div>
            <div>
              <p className="label-caps mb-2">Industry</p>
              <p className="text-body-md font-medium">{project.industry}</p>
            </div>
            <div>
              <p className="label-caps mb-2">Year</p>
              <p className="text-body-md font-medium">{project.year}</p>
            </div>
            <div>
              <p className="label-caps mb-2">Services</p>
              <p className="text-body-sm text-gray-dark">{project.services.join(", ")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <SectionHeader label="Challenge" title="The problem" />
            <Reveal>
              <p className="prose-editorial text-body-lg">{project.challenge}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Strategy */}
      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <SectionHeader label="Strategy" title="Our approach" />
            <Reveal>
              <p className="prose-editorial text-body-lg">{project.strategy}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Execution */}
      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <SectionHeader label="Execution" title="What we built" />
            <Reveal>
              <p className="prose-editorial text-body-lg">{project.execution}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="bg-charcoal text-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Results"
            title="Measurable outcomes"
            className="mb-16 [&_h2]:text-white"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {project.results.map((result, i) => (
              <Reveal key={result.label} delay={i * 0.1}>
                <div className="text-center md:text-left">
                  <p className="headline-display text-display-sm text-primary mb-2">{result.metric}</p>
                  <p className="text-body-sm text-gray">{result.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white border-b border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader label="Gallery" title="Project visuals" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.gallery.map((item, i) => (
              <Reveal key={item.alt} delay={i * 0.1}>
                <div className="editorial-border overflow-hidden">
                  <div className="aspect-[4/3] bg-surface flex items-center justify-center">
                    <span className="font-headline text-2xl text-primary/15 text-center px-4">
                      {item.alt}
                    </span>
                  </div>
                  {item.caption && (
                    <p className="p-4 text-body-sm text-gray-dark border-t border-gray">{item.caption}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="bg-surface border-b border-gray">
        <div className="container-editorial py-16">
          <p className="label-caps mb-6">More Work</p>
          <div className="flex flex-wrap gap-4">
            {portfolioProjects
              .filter((p) => p.slug !== project.slug)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/portfolio/${p.slug}`}
                  className="editorial-border bg-white px-6 py-3 text-body-sm font-medium hover:border-primary hover:text-primary transition-all duration-200"
                >
                  {p.title}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CTABlock
        title="Want results like these?"
        description="Tell us about your project. We will assess fit and identify the highest-impact path forward."
      />
    </>
  );
}
