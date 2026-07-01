// Emitted as a static sitemap.xml during `output: 'export'`.
import type { MetadataRoute } from "next";

const SITE_URL = "https://marioaraya.com";

// Required so `output: 'export'` emits a static sitemap.xml at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
