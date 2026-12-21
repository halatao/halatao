import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/routing";
import { webPages } from "@/web/meta";

export const dynamic = "force-static";

// Pages of the new site (src/app/(web)) plus the legal pages. <lastmod> is left out until
// each page has a real "last checked" date; Google ignores changefreq and priority.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(webPages).map((page) => ({ url: absoluteUrl(page.path) })),
    { url: absoluteUrl("/privacy-policy/") },
    { url: absoluteUrl("/data-deletion/") },
  ];
}
