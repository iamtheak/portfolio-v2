import type { MetadataRoute } from "next";
import { SECTIONS } from "../data";
import { siteUrl } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return SECTIONS.map(({ href }) => ({ url: new URL(href, siteUrl).href }));
}
