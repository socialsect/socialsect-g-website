"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Industry } from "@/lib/data/types";
import { Reveal } from "@/components/motion/Reveal";
import { gsap } from "@/lib/gsap";

interface IndustryCardProps {
  industry: Industry;
  index?: number;
}

export function IndustryCard({ industry, index = 0 }: IndustryCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const pulseRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const onActivate = (e: Event) => {
      const detail = (e as CustomEvent<{ index: number; strength: number }>).detail;
      if (detail.index === index) return;

      gsap.to(card, {
        x: detail.strength * 4,
        y: detail.strength * -2,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(pulseRef.current, {
        opacity: detail.strength * 0.6,
        scale: 1 + detail.strength * 0.08,
        duration: 0.45,
        ease: "power2.out",
      });
    };

    const onDeactivate = () => {
      gsap.to(card, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.55)" });
      gsap.to(pulseRef.current, { opacity: 0, scale: 1, duration: 0.4 });
    };

    const onSelfEnter = () => {
      gsap.to(titleRef.current, { y: -3, duration: 0.4, ease: "power3.out" });
      gsap.to(descRef.current, { y: -2, duration: 0.45, ease: "power3.out", delay: 0.03 });
      gsap.to(pulseRef.current, { opacity: 0.35, duration: 0.35 });
    };

    const onSelfLeave = () => {
      gsap.to(titleRef.current, { y: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
      gsap.to(descRef.current, { y: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
    };

    card.addEventListener("industry-network-activate", onActivate);
    card.addEventListener("industry-network-deactivate", onDeactivate);
    card.addEventListener("pointerenter", onSelfEnter);
    card.addEventListener("pointerleave", onSelfLeave);

    return () => {
      card.removeEventListener("industry-network-activate", onActivate);
      card.removeEventListener("industry-network-deactivate", onDeactivate);
      card.removeEventListener("pointerenter", onSelfEnter);
      card.removeEventListener("pointerleave", onSelfLeave);
    };
  }, [index]);

  return (
    <Reveal delay={index * 0.05} className="h-full">
      <Link
        ref={cardRef}
        href={`/industries/${industry.slug}`}
        data-industry-node={index}
        className="group relative block editorial-border bg-white p-6 md:p-8 h-full overflow-hidden"
      >
        <span
          ref={pulseRef}
          className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-primary/10 opacity-0 blur-xl"
          aria-hidden="true"
        />
        <h3 ref={titleRef} className="headline-display text-heading-md mb-3 relative z-10">
          {industry.title}
        </h3>
        <p ref={descRef} className="prose-editorial text-body-sm relative z-10">
          {industry.shortDescription}
        </p>
      </Link>
    </Reveal>
  );
}
