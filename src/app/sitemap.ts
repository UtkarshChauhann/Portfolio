import type { MetadataRoute } from "next";
import { productionOrigin } from "@/lib/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = productionOrigin();
  return origin ? ["/", ...projects.map(project => `/projects/${project.id}`)].map(route => ({ url: new URL(route, origin).href })) : [];
}
