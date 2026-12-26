import type { MetadataRoute } from "next"

import { contentUpdated, primaryRoutes, SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return primaryRoutes.map((pathname) => ({
    url: new URL(pathname, SITE_URL).toString(),
    lastModified: new Date(contentUpdated(pathname)),
    changeFrequency: pathname === "/" ? "weekly" : "monthly",
    priority: pathname === "/" ? 1 : pathname.includes("airpods") || pathname === "/audio-sharing-on-mac/" ? 0.9 : 0.7,
  }))
}
