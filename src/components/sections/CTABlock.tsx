import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

interface CTABlockProps {
  title?: string;
  description?: string;
  variant?: "default" | "dark";
}

export function CTABlock({
  title = "Ready to build your growth system?",
  description = "Schedule a consultation. We will review your current digital presence and identify the highest-impact opportunities.",
  variant = "default",
}: CTABlockProps) {
  const isDark = variant === "dark";

  return (
    <section className={isDark ? "bg-charcoal" : "bg-surface"}>
      <div className="container-editorial section-padding">
        <Reveal>
          <div className="max-w-prose mx-auto text-center">
            <h2
              className={`headline-display text-display-sm md:text-display-md mb-6 ${
                isDark ? "text-white" : "text-charcoal"
              }`}
            >
              {title}
            </h2>
            <p
              className={`text-body-lg mb-10 ${
                isDark ? "text-gray" : "text-gray-dark"
              }`}
            >
              {description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button href="/contact" size="lg" variant={isDark ? "primary" : "primary"}>
                Schedule a Consultation
              </Button>
              <Button
                href="/portfolio"
                size="lg"
                variant={isDark ? "outline-light" : "outline"}
              >
                View Our Work
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
