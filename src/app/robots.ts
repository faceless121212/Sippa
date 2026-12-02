import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Explore and character pages are public and indexable; the rest of /app is signed-in only.
      // Crawlers follow the most specific rule, so these allows win over the /app/ disallow.
      allow: ["/", "/app/explore", "/app/c/"],
      disallow: ["/api/", "/app/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
