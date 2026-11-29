import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/data/profile";

function readSiteUrl() {
  try {
    const url = new URL(process.env.SITE_URL ?? "");
    if (
      (url.protocol === "https:" || url.protocol === "http:") &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash &&
      !url.username &&
      !url.password
    )
      return url;
  } catch {
    // An unconfigured origin is useful for local and private builds.
  }
}

export const siteUrl = readSiteUrl();
export const siteTitle = `${profile.name} | ${profile.field}`;
export const siteDescription =
  "Professional portfolio of Kurcy Tua, an M.Sc. student in Genetic Engineering and Biotechnology at SUST, with research interests in molecular biology, bioinformatics and computational biology.";

export const availability = process.env.SHOW_AVAILABILITY !== "false";
const publicCv = process.env.PUBLIC_CV_PATH;
export const cvPath =
  process.env.SHOW_CV_DOWNLOAD === "true" &&
  publicCv &&
  /^\/documents\/resume\/[\w.-]+\.pdf$/.test(publicCv) &&
  existsSync(join(process.cwd(), "public", publicCv.slice(1)))
    ? publicCv
    : undefined;
const publicPhone = process.env.PUBLIC_PHONE_NUMBER?.trim();
export const phone =
  process.env.SHOW_PHONE === "true" &&
  publicPhone &&
  /^\+[1-9]\d{1,14}$/.test(publicPhone)
    ? { display: publicPhone, href: `tel:${publicPhone}` }
    : undefined;
export const nationality =
  process.env.SHOW_NATIONALITY === "true"
    ? process.env.PUBLIC_NATIONALITY?.trim() || undefined
    : undefined;
