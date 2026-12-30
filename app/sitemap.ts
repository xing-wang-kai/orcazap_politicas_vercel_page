import type { MetadataRoute } from "next";
import { site, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacidade", "/termos"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: site.updatedAt,
  }));
}
