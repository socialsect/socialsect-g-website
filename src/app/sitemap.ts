import { MetadataRoute } from "next";

/** Sitemap disabled , site is not intended for indexing or crawling. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [];
}
