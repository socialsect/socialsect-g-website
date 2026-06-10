import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CTABlock } from "@/components/sections/CTABlock";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, web applications, mobile apps, SEO, and digital marketing — integrated digital growth services from SocialSect.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        title="Integrated capabilities for digital growth"
        description="Every service we offer connects to a business outcome — leads, revenue, market positioning. We do not sell siloed deliverables."
        cta={{ label: "Schedule a Consultation", href: "/contact" }}
      />

      <section className="bg-surface border-b border-gray">
        <div className="container-editorial section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
