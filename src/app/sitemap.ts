import type { MetadataRoute } from "next";

import contentLastmod from "@/content/generated/content-lastmod.json";
import { getIndexablePages, getPageSourceModule } from "@/content/registry";
import type { ContentPage } from "@/content/types";
import { absoluteUrl, buildPagePath } from "@/lib/routing";

export const dynamic = "force-static";

// <changefreq> and <priority> were dropped here: Google ignores both. <lastmod>
// is the field it actually uses to schedule recrawls, and it is derived from
// the git history of the content module each page is defined in - see
// scripts/generate-content-lastmod.ts. Pages whose module has no recorded date
// simply omit lastmod rather than claim the build date.
const moduleLastmod = contentLastmod.modules as Record<string, string | undefined>;

function lastModifiedFor(page: ContentPage): Date | undefined {
  const source = getPageSourceModule(page);
  const recorded = source ? moduleLastmod[source] : undefined;
  if (!recorded) {
    return undefined;
  }

  const parsed = new Date(recorded);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const contentPages = getIndexablePages().map((page) => {
    const lastModified = lastModifiedFor(page);

    return {
      url: absoluteUrl(buildPagePath(page)),
      ...(lastModified ? { lastModified } : {}),
    };
  });

  return [
    ...contentPages,
    { url: absoluteUrl("/privacy-policy/") },
    { url: absoluteUrl("/data-deletion/") },
  ];
}
