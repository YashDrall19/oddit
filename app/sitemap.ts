import type { MetadataRoute } from "next";
import { brand, nav } from "@/data/branding";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return brand.domain
    ? [
        ...nav.map((n) => n[1]),
        ...services.map((s) => "/services/" + s.slug),
        ...projects.map((p) => "/projects/" + p.slug),
      ].map((path) => ({ url: brand.domain + path }))
    : [];
}
