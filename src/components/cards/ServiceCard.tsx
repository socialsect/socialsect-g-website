"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { Service } from "@/lib/data/types";
import { Reveal } from "@/components/motion/Reveal";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const uid = useId().replace(/:/g, "");
  const cardRef = useRef<HTMLAnchorElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<SVGSVGElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const card = cardRef.current;
    if (!card || reducedMotion) return;

    registerGsap();
    let hovering = false;

    const onEnter = () => {
      hovering = true;
      gsap.to(bgRef.current, { opacity: 1, duration: 0.5, ease: "power2.out" });
      gsap.to(gridRef.current, { opacity: 0.55, duration: 0.6, ease: "power2.out" });
      gsap.fromTo(
        gridRef.current?.querySelectorAll("[data-node]") ?? [],
        { attr: { r: 2 } },
        { attr: { r: 4 }, duration: 0.7, stagger: 0.04, ease: "back.out(2)" }
      );
      gsap.to(labelRef.current, { y: -4, duration: 0.45, ease: "power3.out" });
      gsap.to(titleRef.current, { y: -6, duration: 0.5, ease: "power3.out", delay: 0.02 });
      gsap.to(taglineRef.current, { y: -3, duration: 0.55, ease: "power3.out", delay: 0.04 });
      gsap.to(ctaRef.current, { y: -2, duration: 0.5, ease: "power3.out", delay: 0.06 });
      gsap.to(arrowRef.current, { x: 6, duration: 0.55, ease: "power3.out" });
    };

    const onLeave = () => {
      hovering = false;
      gsap.to(bgRef.current, { opacity: 0, duration: 0.45, ease: "power2.inOut" });
      gsap.to(gridRef.current, { opacity: 0, duration: 0.4 });
      gsap.to([labelRef.current, titleRef.current, taglineRef.current, ctaRef.current], {
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.6)",
      });
      gsap.to(arrowRef.current, { x: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    };

    const onMove = (e: PointerEvent) => {
      if (!hovering) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(card, {
        rotateY: px * 8,
        rotateX: -py * 6,
        transformPerspective: 900,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
      });

      gsap.to(bgRef.current, {
        x: px * 18,
        y: py * 14,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(labelRef.current, {
        x: px * 10,
        y: py * 6 - 4,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(titleRef.current, {
        x: px * 14,
        y: py * 8 - 6,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(taglineRef.current, {
        x: px * 8,
        y: py * 5 - 3,
        duration: 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(ctaRef.current, {
        x: px * 16,
        y: py * 4 - 2,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("pointermove", onMove);

    return () => {
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion]);

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Link
        ref={cardRef}
        href={`/services/${service.slug}`}
        data-system-node={index}
        className="group relative flex h-full flex-col editorial-border bg-white p-8 md:p-10 overflow-hidden"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          ref={bgRef}
          className="pointer-events-none absolute inset-0 opacity-0"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-primary/[0.03]" />
          <svg
            ref={gridRef}
            className="absolute inset-0 h-full w-full opacity-0"
            viewBox="0 0 400 320"
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <pattern id={`svc-grid-${uid}`} width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" stroke="#695AF2" strokeWidth="0.5" strokeOpacity="0.2" fill="none" />
              </pattern>
            </defs>
            <rect width="400" height="320" fill={`url(#svc-grid-${uid})`} />
            {[
              [60, 80], [180, 140], [320, 60], [100, 220], [280, 240], [200, 40],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle data-node cx={cx} cy={cy} r="2" fill="#695AF2" fillOpacity="0.35" />
                <circle cx={cx} cy={cy} r="12" stroke="#695AF2" strokeWidth="0.5" strokeOpacity="0.15" fill="none" />
              </g>
            ))}
            <path
              d="M 60 80 L 180 140 L 320 60"
              stroke="#695AF2"
              strokeWidth="1"
              strokeOpacity="0.2"
              strokeDasharray="4 6"
            />
            <path
              d="M 100 220 L 200 40 L 280 240"
              stroke="#695AF2"
              strokeWidth="1"
              strokeOpacity="0.15"
              strokeDasharray="4 6"
            />
          </svg>
        </div>

        <span ref={labelRef} className="label-caps text-primary mb-6 block relative z-10">
          {service.shortTitle}
        </span>
        <h3 ref={titleRef} className="headline-display text-heading-lg mb-4 relative z-10">
          {service.title}
        </h3>
        <p ref={taglineRef} className="prose-editorial mb-6 flex-grow relative z-10">
          {service.tagline}
        </p>
        <span ref={ctaRef} className="mt-auto inline-flex items-center text-body-sm font-medium text-charcoal relative z-10">
          Explore service
          <svg
            ref={arrowRef}
            className="ml-2 w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </Link>
    </Reveal>
  );
}
