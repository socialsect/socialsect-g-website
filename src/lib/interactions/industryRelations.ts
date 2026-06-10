import { industries } from "@/lib/data/industries";

function slugToIndex(slugs: string[]) {
  return new Map(slugs.map((slug, i) => [slug, i]));
}

function buildRelations(slugs: string[]): number[][] {
  const index = slugToIndex(slugs);
  const relations: number[][] = slugs.map(() => []);

  industries.forEach((industry) => {
    const i = index.get(industry.slug);
    if (i === undefined) return;

    industry.relatedProjects.forEach((project) => {
      industries.forEach((other) => {
        if (other.slug === industry.slug) return;
        const j = index.get(other.slug);
        if (j === undefined) return;
        if (other.relatedProjects.includes(project) && !relations[i].includes(j)) {
          relations[i].push(j);
        }
      });
    });
  });

  const servicePairs: [string, string][] = [
    ["healthcare", "insurance"],
    ["fintech", "insurance"],
    ["fintech", "saas-technology"],
    ["education", "saas-technology"],
    ["real-estate", "legal"],
    ["travel-hospitality", "education"],
  ];

  servicePairs.forEach(([a, b]) => {
    const i = index.get(a);
    const j = index.get(b);
    if (i === undefined || j === undefined) return;
    if (!relations[i].includes(j)) relations[i].push(j);
    if (!relations[j].includes(i)) relations[j].push(i);
  });

  return relations;
}

export function getIndustryRelationsForSlugs(slugs: string[]) {
  return buildRelations(slugs);
}
