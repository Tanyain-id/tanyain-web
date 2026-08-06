
import { SITEMAP_CONFIG } from "@/lib/config/sitemap.config";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard", "/admin"],
    },
    sitemap: SITEMAP_CONFIG.sitemap,
  };
}