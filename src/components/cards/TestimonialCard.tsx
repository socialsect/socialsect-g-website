import { Testimonial } from "@/lib/data/types";
import { Reveal } from "@/components/motion/Reveal";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <Reveal delay={index * 0.1}>
      <blockquote className="editorial-border bg-white p-8 md:p-10 h-full flex flex-col">
        <p className="font-headline text-heading-md text-charcoal mb-8 flex-grow leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        <footer>
          <cite className="not-italic">
            <span className="block font-body font-medium text-charcoal">{testimonial.author}</span>
            <span className="block text-body-sm text-gray-dark mt-1">
              {testimonial.role}, {testimonial.company}
            </span>
          </cite>
        </footer>
      </blockquote>
    </Reveal>
  );
}
