import type { MetadataRoute } from "next";
import { origin } from "./site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/", "/dashboard/"] },
    sitemap: origin ? origin + "/sitemap.xml" : undefined,
  };
}
