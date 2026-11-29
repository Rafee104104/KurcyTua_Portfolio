import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { navigation } from "@/data/navigation";
import { research } from "@/data/research";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return [
    ...navigation.map(({ href }) => ({ url: new URL(href, siteUrl).href })),
    ...research.map(({ slug }) => ({
      url: new URL(`/research/${slug}`, siteUrl).href,
    })),
  ];
}
