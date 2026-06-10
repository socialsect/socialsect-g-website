import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

interface PageHeroProps {
  label?: string;
  title: string;
  description?: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero({ label, title, description, cta, secondaryCta }: PageHeroProps) {
  return (
    <section className="bg-white border-b border-gray">
      <div className="container-editorial section-padding">
        <div className="max-w-4xl">
          {label && (
            <Reveal>
              <p className="label-caps mb-6">{label}</p>
            </Reveal>
          )}
          <Reveal delay={0.1}>
            <h1 className="headline-display text-display-md md:text-display-lg lg:text-display-xl mb-6">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={0.2}>
              <p className="text-body-lg md:text-xl text-gray-dark max-w-prose leading-relaxed mb-10">
                {description}
              </p>
            </Reveal>
          )}
          {(cta || secondaryCta) && (
            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                {cta && <Button href={cta.href} size="lg">{cta.label}</Button>}
                {secondaryCta && (
                  <Button href={secondaryCta.href} size="lg" variant="outline">
                    {secondaryCta.label}
                  </Button>
                )}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
