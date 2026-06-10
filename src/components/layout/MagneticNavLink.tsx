"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

interface MagneticNavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function MagneticNavLink({ href, children, className, onClick }: MagneticNavLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const link = linkRef.current;
    const line = lineRef.current;
    const glow = glowRef.current;
    if (!link || !line || !glow || reducedMotion) return;

    registerGsap();

    const onEnter = () => {
      gsap.to(line, { scaleX: 1, duration: 0.45, ease: "power3.out" });
      gsap.to(glow, { opacity: 1, duration: 0.35, ease: "power2.out" });
    };

    const onLeave = () => {
      gsap.to(line, { scaleX: 0, duration: 0.35, ease: "power2.inOut" });
      gsap.to(glow, { opacity: 0, duration: 0.3 });
      gsap.to(link, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.65)" });
    };

    const onMove = (e: PointerEvent) => {
      const rect = link.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = e.clientY - rect.top;
      const dx = (px - 0.5) * 8;
      const dy = (py - 0.5) * 4;

      gsap.to(link, { x: dx, y: dy, duration: 0.4, ease: "power3.out", overwrite: "auto" });
      gsap.to(line, {
        x: px * rect.width * 0.15,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(glow, {
        x: px * rect.width * 0.25 - rect.width * 0.125,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    link.addEventListener("pointerenter", onEnter);
    link.addEventListener("pointerleave", onLeave);
    link.addEventListener("pointermove", onMove);

    return () => {
      link.removeEventListener("pointerenter", onEnter);
      link.removeEventListener("pointerleave", onLeave);
      link.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion]);

  return (
    <Link
      ref={linkRef}
      href={href}
      prefetch
      onClick={onClick}
      className={cn("relative inline-block text-body-sm font-medium text-charcoal", className)}
    >
      <span className="relative z-10">{children}</span>
      <span
        ref={glowRef}
        className="pointer-events-none absolute -bottom-1 left-0 h-3 w-1/2 opacity-0 blur-md bg-primary/30"
        aria-hidden="true"
      />
      <span
        ref={lineRef}
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-primary"
        aria-hidden="true"
      />
    </Link>
  );
}
