import type { Metadata } from "next";
import { siteUrl } from "@/config/site";
import { navigation } from "@/data/navigation";

export function pageMetadata(
  path: string,
  title?: string,
  description?: string,
): Metadata {
  const entry = navigation.find((item) => item.href === path);
  const label = title ?? entry?.label;
  const summary = description ?? entry?.description;
  return {
    title: label,
    description: summary,
    alternates: siteUrl ? { canonical: new URL(path, siteUrl) } : undefined,
    openGraph: {
      title: label ? `${label} | Kurcy Tua` : undefined,
      description: summary,
      url: siteUrl ? new URL(path, siteUrl) : undefined,
    },
  };
}
