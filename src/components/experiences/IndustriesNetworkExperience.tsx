
"use client";

import { ReactNode, useEffect, useMemo, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { getIndustryRelationsForSlugs } from "@/lib/interactions/industryRelations";

interface IndustriesNetworkExperienceProps {
  children: ReactNode;
  slugs: string[];
}

interface NodePoint {
  x: number;
  y: number;
  el: HTMLElement;
}

export function IndustriesNetworkExperience({ children, slugs }: IndustriesNetworkExperienceProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const relations = useMemo(() => getIndustryRelationsForSlugs(slugs), [slugs]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !gridRef.current || !svgRef.current) return;

    registerGsap();
    let nodes: NodePoint[] = [];
    const lineEls: SVGLineElement[] = [];
    const linePairs: { from: number; to: number }[] = [];

    relations.forEach((related, i) => {
      related.forEach((j) => {
        if (i < j) linePairs.push({ from: i, to: j });
      });
    });

    const measure = () => {
      const sectionRect = sectionRef.current!.getBoundingClientRect();
      const cards = gridRef.current!.querySelectorAll<HTMLElement>("[data-industry-node]");
      nodes = Array.from(cards).map((el) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - sectionRect.left,
          y: r.top + r.height / 2 - sectionRect.top,
          el,
        };
      });

      const svg = svgRef.current!;
      svg.setAttribute("width", String(sectionRect.width));
      svg.setAttribute("height", String(sectionRect.height));

      lineEls.length = 0;
      svg.querySelectorAll("line[data-network-line]").forEach((l) => l.remove());

      linePairs.forEach(({ from, to }) => {
        if (!nodes[from] || !nodes[to]) return;
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("data-network-line", "true");
        line.setAttribute("x1", String(nodes[from].x));
        line.setAttribute("y1", String(nodes[from].y));
        line.setAttribute("x2", String(nodes[to].x));
        line.setAttribute("y2", String(nodes[to].y));
        line.setAttribute("stroke", "#695AF2");
        line.setAttribute("stroke-width", "1");
        line.setAttribute("stroke-opacity", "0.12");
        line.setAttribute("stroke-dasharray", "4 8");
        svg.appendChild(line);
        lineEls.push(line);
      });
    };

    const pulseLine = (from: number, to: number, strength: number) => {
      linePairs.forEach(({ from: f, to: t }, idx) => {
        if ((f === from && t === to) || (f === to && t === from)) {
          gsap.to(lineEls[idx], {
            strokeOpacity: 0.12 + strength * 0.55,
            strokeWidth: 1 + strength * 1.5,
            duration: 0.4,
            ease: "power2.out",
          });
        }
      });
    };

    const resetLines = () => {
      lineEls.forEach((line) => {
        gsap.to(line, { strokeOpacity: 0.12, strokeWidth: 1, duration: 0.5, ease: "power2.inOut" });
      });
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-industry-node]");
      if (!target || !gridRef.current?.contains(target)) return;

      const idx = Number(target.getAttribute("data-industry-node"));
      if (Number.isNaN(idx)) return;

      relations[idx]?.forEach((relatedIdx) => {
        const strength = 0.75;
        pulseLine(idx, relatedIdx, strength);
        nodes[relatedIdx]?.el.dispatchEvent(
          new CustomEvent("industry-network-activate", {
            detail: { index: idx, strength },
            bubbles: true,
          })
        );
      });
    };

    const onPointerOut = (e: PointerEvent) => {
      const related = (e.target as HTMLElement).closest<HTMLElement>("[data-industry-node]");
      if (!related) return;
      const to = e.relatedTarget as HTMLElement | null;
      if (to?.closest?.("[data-industry-node]")) return;

      resetLines();
      nodes.forEach((n) => {
        n.el.dispatchEvent(new CustomEvent("industry-network-deactivate", { bubbles: true }));
      });
    };

    const ctx = gsap.context(() => {
      measure();
      const grid = gridRef.current!;
      grid.addEventListener("pointerover", onPointerOver);
      grid.addEventListener("pointerout", onPointerOut);
      window.addEventListener("resize", measure);

      return () => {
        grid.removeEventListener("pointerover", onPointerOver);
        grid.removeEventListener("pointerout", onPointerOut);
        window.removeEventListener("resize", measure);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, slugs, relations]);

  return (
    <div ref={sectionRef} className="relative">
      <svg ref={svgRef} className="absolute inset-0 pointer-events-none z-0" aria-hidden="true" />
      <div ref={gridRef} className="relative z-10">
        {children}
      </div>
    </div>
  );
}
