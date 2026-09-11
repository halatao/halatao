// Safe to edit manually: central indexation policy applied on top of page definitions.
//
// Background (SEO audit, 2026-09-09):
// Over the three months to 2026-09-06 the English informational layer produced
// 1113 impressions and 1 click at an average position of 18.1, mostly from
// markets that are not served (notably US and South Asia). Keeping it indexed
// spends crawl budget and blurs the site's topical signal without producing
// inquiries.
//
// The English commercial layer stays indexed so referral and word-of-mouth
// traffic still finds a credible English presence: home, service pages and
// their hub, the delivery process page, references and the inquiry page.
//
// Pages excluded here keep `follow: true`, so internal links on them still pass
// signals to the commercial pages they point at.
//
// To re-index a group, remove it from the sets below - nothing else is needed.

import type { ContentPage, PageType } from "@/content/types";

/** English page types whose intent is informational rather than commercial. */
const NOINDEXED_EN_PAGE_TYPES = new Set<PageType>([
  "guide",
  "use_case",
  "comparison",
  "problem",
  "tool",
]);

/** English section hubs that only list the page types above. */
const NOINDEXED_EN_HUBS = new Set<string>([
  "hub-guides",
  "hub-use-cases",
  "hub-comparisons",
  "hub-problems",
  "hub-templates",
]);

/** True when the policy (not the page definition) withdraws a page from the index. */
export function isNoindexedByPolicy(page: ContentPage): boolean {
  if (page.locale !== "en") {
    return false;
  }

  return NOINDEXED_EN_HUBS.has(page.translationKey) || NOINDEXED_EN_PAGE_TYPES.has(page.pageType);
}

/**
 * Applies the policy to a single page. Pages already marked non-indexable in
 * their definition are returned untouched, so explicit editorial decisions win.
 */
export function applyIndexationPolicy(page: ContentPage): ContentPage {
  if (!page.indexable || !isNoindexedByPolicy(page)) {
    return page;
  }

  return { ...page, indexable: false, follow: true };
}
