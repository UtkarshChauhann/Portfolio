import type { MetadataRoute } from "next";
import { productionOrigin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const origin = productionOrigin();
  return origin
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", origin).href }
    : { rules: { userAgent: "*", disallow: "/" } };
}
