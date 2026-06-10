"use client";

import { RefObject, useEffect } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface MagneticOptions {
  strength?: number;
  maxDistance?: number;
}

export function useMagneticElement(
  ref: RefObject<HTMLElement | null>,
  { strength = 0.35, maxDistance = 120 }: MagneticOptions = {}
) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    registerGsap();
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - dist / maxDistance);

        gsap.to(el, {
          x: dx * strength * influence,
          y: dy * strength * influence,
          duration: 0.55,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.65)" });
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref, reducedMotion, strength, maxDistance]);
}
