// Emitted as a static robots.txt during `output: 'export'`.
import type { MetadataRoute } from "next";

const SITE_URL = "https://marioaraya.com";

// Required so `output: 'export'` emits a static robots.txt at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
