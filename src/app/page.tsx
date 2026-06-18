import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { PortfolioCard } from "@/components/cards/PortfolioCard";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CTABlock } from "@/components/sections/CTABlock";
import { Reveal } from "@/components/motion/Reveal";
import {
  HeroExperience,
  IndustriesNetworkExperience,
  ProcessExperience,
  ResultsExperience,
  ServicesNetworkExperience,
} from "@/components/experiences";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { portfolioProjects } from "@/lib/data/portfolio";
import {
  homeHero,
  whySocialSect,
  process,
  results,
  testimonials,
  insights,
  faqs,
} from "@/lib/data/home";

export default function HomePage() {
  const featuredIndustries = industries.slice(0, 8);

  return (
    <>
      {/* Hero */}
      <HeroExperience>
        <div className="max-w-5xl">
            <Reveal>
              <p className="label-caps mb-8">Digital Growth Partner</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="headline-display text-display-md md:text-display-lg lg:text-display-xl mb-8">
                {homeHero.headline}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-body-lg md:text-xl text-gray-dark max-w-2xl leading-relaxed mb-10">
                {homeHero.subheadline}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact" size="lg">{homeHero.cta}</Button>
                <Button href="/portfolio" size="lg" variant="outline">{homeHero.secondaryCta}</Button>
              </div>
            </Reveal>
          </div>
      </HeroExperience>

      {/* Services Overview */}
      <section className="bg-surface border-t border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="What We Do"
            title="Digital systems built for growth"
            description="We combine strategy, design, development, and marketing into integrated growth systems , not disconnected deliverables."
            className="mb-16"
          />
          <ServicesNetworkExperience>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <ServiceCard key={service.slug} service={service} index={i} />
              ))}
            </div>
          </ServicesNetworkExperience>
          <Reveal className="mt-12 text-center">
            <Link href="/services" prefetch className="link-underline text-body-md font-medium">
              View all services
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Industries Overview */}
      <section className="bg-white border-t border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Industries"
            title="Deep experience across sectors"
            description="Your industry context shapes every decision we make , from compliance requirements to buyer behavior."
            className="mb-16"
          />
          <IndustriesNetworkExperience slugs={featuredIndustries.map((i) => i.slug)}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredIndustries.map((industry, i) => (
                <IndustryCard key={industry.slug} industry={industry} index={i} />
              ))}
            </div>
          </IndustriesNetworkExperience>
          <Reveal className="mt-12 text-center">
            <Button href="/industries" variant="outline">Explore All Industries</Button>
          </Reveal>
        </div>
      </section>

      {/* Featured Work */}
      <section className="bg-surface border-t border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Selected Work"
            title="Results that speak for themselves"
            description="A selection of projects where strategy, execution, and measurable outcomes aligned."
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioProjects.slice(0, 4).map((project, i) => (
              <PortfolioCard key={project.slug} project={project} index={i} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Button href="/portfolio" variant="outline">View Full Portfolio</Button>
          </Reveal>
        </div>
      </section>

      {/* Why SocialSect */}
      <section className="bg-white border-t border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Why SocialSect"
            title="A partner, not a vendor"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray editorial-border">
            {whySocialSect.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="bg-white p-8 md:p-12 h-full">
                  <h3 className="headline-display text-heading-lg mb-4">{item.title}</h3>
                  <p className="prose-editorial">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-charcoal text-white border-t border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Our Process"
            title="From discovery to measurable growth"
            className="mb-16 [&_h2]:text-white [&_p]:text-gray"
          />
          <ProcessExperience steps={process} />
        </div>
      </section>

      {/* Results */}
      <ResultsExperience stats={results} />

      {/* Testimonials */}
      <section className="bg-surface border-t border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Client Perspectives"
            title="What our partners say"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.author} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="bg-white border-t border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="Insights"
            title="Perspectives on digital growth"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08} className="h-full">
                <Link
                  href={`/blog/${post.slug}`}
                  prefetch
                  className="group flex h-full flex-col editorial-border bg-white p-8 transition-all duration-300 hover:border-primary"
                >
                  <span className="label-caps mb-4 block">{post.category}</span>
                  <h3 className="headline-display text-heading-md mb-3 group-hover:text-primary transition-colors duration-200">
                    {post.title}
                  </h3>
                  <p className="prose-editorial text-body-sm mb-4 flex-grow">{post.excerpt}</p>
                  <span className="text-body-sm text-gray-dark mt-auto">{post.readTime} read</span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Button href="/blog" variant="outline">Read All Insights</Button>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface border-t border-gray">
        <div className="container-editorial section-padding">
          <SectionHeader
            label="FAQ"
            title="Common questions"
            className="mb-16"
          />
          <div className="max-w-3xl">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <CTABlock variant="dark" />
    </>
  );
}
