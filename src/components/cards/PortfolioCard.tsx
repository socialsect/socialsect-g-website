"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { PortfolioProject } from "@/lib/data/types";
import { Reveal } from "@/components/motion/Reveal";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface PortfolioCardProps {
  project: PortfolioProject;
  index?: number;
}

export function PortfolioCard({ project, index = 0 }: PortfolioCardProps) {
  const uid = useId().replace(/:/g, "");
  const cardRef = useRef<HTMLAnchorElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<SVGCircleElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const featuredMetrics = project.results.slice(0, 2);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || reducedMotion) return;

    registerGsap();
    let hovering = false;
    const metricEls = metricsRef.current?.querySelectorAll("[data-metric]") ?? [];

    const onEnter = () => {
      hovering = true;
      gsap.to(portalRef.current, {
        attr: { r: 180 },
        opacity: 0.35,
        duration: 0.7,
        ease: "power3.out",
      });
      gsap.to(overlayRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.65,
        ease: "power3.inOut",
      });
      gsap.fromTo(
        metricEls,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: "power3.out", delay: 0.12 }
      );
      gsap.to(contentRef.current, { y: -4, duration: 0.5, ease: "power3.out" });
    };

    const onLeave = () => {
      hovering = false;
      gsap.to(portalRef.current, {
        attr: { r: 0 },
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
      });
      gsap.to(overlayRef.current, {
        clipPath: "inset(100% 0% 0% 0%)",
        duration: 0.45,
        ease: "power2.inOut",
      });
      gsap.to(metricEls, { y: 16, opacity: 0, duration: 0.3, stagger: 0.03 });
      gsap.to(contentRef.current, { y: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
      gsap.to(mediaRef.current, { x: 0, y: 0, rotateY: 0, duration: 0.7, ease: "power3.out" });
    };

    const onMove = (e: PointerEvent) => {
      if (!hovering) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(mediaRef.current, {
        x: px * 14,
        y: py * 10,
        rotateY: px * 6,
        transformPerspective: 800,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (portalRef.current) {
        const cx = ((e.clientX - rect.left) / rect.width) * 100;
        const cy = ((e.clientY - rect.top) / rect.height) * 100;
        portalRef.current.setAttribute("cx", String(cx));
        portalRef.current.setAttribute("cy", String(cy));
      }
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
    <Reveal delay={index * 0.08}>
      <Link
        ref={cardRef}
        href={`/portfolio/${project.slug}`}
        className="group relative block editorial-border bg-white overflow-hidden"
        style={{ perspective: "900px" }}
      >
        <div ref={mediaRef} className="aspect-[16/10] bg-surface relative overflow-hidden">
          {project.heroImage ? (
            <Image
              src={project.heroImage}
              alt={`${project.title} project preview`}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
              <span className="font-headline text-display-sm text-primary/20">{project.client}</span>
            </div>
          )}

          <svg
            className="absolute inset-0 h-full w-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id={`portal-${uid}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#695AF2" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#695AF2" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle
              ref={portalRef}
              cx="50%"
              cy="50%"
              r="0"
              fill={`url(#portal-${uid})`}
              opacity="0"
            />
          </svg>

          <div
            ref={overlayRef}
            className="absolute inset-0 flex items-end p-6 md:p-8 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-transparent"
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
          >
            <div ref={metricsRef} className="flex gap-8 w-full">
              {featuredMetrics.map((result) => (
                <div key={result.label} data-metric className="opacity-0">
                  <p className="headline-display text-heading-lg text-white tabular-nums">{result.metric}</p>
                  <p className="text-body-sm text-gray mt-1">{result.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div ref={contentRef} className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="label-caps">{project.industry}</span>
            <span className="text-gray">·</span>
            <span className="text-body-sm text-gray-dark">{project.year}</span>
          </div>
          <h3 className="headline-display text-heading-lg mb-2">{project.title}</h3>
          <p className="prose-editorial text-body-sm">{project.tagline}</p>
        </div>
      </Link>
    </Reveal>
  );
}
