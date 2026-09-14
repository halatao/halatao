// Safe to edit manually: central content registry and lookup helpers.

import { corePages } from "@/content/pages/stage1/core";
import { auditPages } from "@/content/pages/stage1/audit";
import { stage1HubPages } from "@/content/pages/stage1/hubs";
import { problemPages } from "@/content/pages/stage1/problems";
import { growthProblemPages } from "@/content/pages/stage1/problems-growth";
import { servicePages } from "@/content/pages/stage1/services";
import { referencePages } from "@/content/pages/stage1/references";
import { caseStudyPages } from "@/content/pages/stage2/case-studies";
import { comparisonPages } from "@/content/pages/stage2/comparisons";
import { guidePages } from "@/content/pages/stage2/guides";
import { demandGuidePages } from "@/content/pages/stage2/guides-demand";
import { growthGuidePages } from "@/content/pages/stage2/guides-growth";
import { stage2HubPages } from "@/content/pages/stage2/hubs";
import { useCasePages } from "@/content/pages/stage2/use-cases";
import { growthUseCasePages } from "@/content/pages/stage2/use-cases-growth";
import { advancedGuidePages } from "@/content/pages/stage3/advanced-guides";
import { stage3HubPages } from "@/content/pages/stage3/hubs";
import { locationPages } from "@/content/pages/stage3/locations";
import { technologyPages } from "@/content/pages/stage3/technologies";
import { toolPages } from "@/content/pages/stage3/tools";
import { growthToolPages } from "@/content/pages/stage3/tools-growth";
import { applyIndexationPolicy } from "@/content/indexation";
import type { ContentPage, Locale, PageType } from "@/content/types";
import { validateContentPages } from "@/lib/content-validation";
import { buildLocalizedPath, buildPagePath } from "@/lib/routing";

// Each group records the content module it comes from, so the sitemap can emit
// a <lastmod> derived from that module's real git history rather than the build
// date. Keys match the module paths in src/content/generated/content-lastmod.json.
const pageGroups: ReadonlyArray<{ source: string; pages: readonly ContentPage[] }> = [
  { source: "stage1/core", pages: corePages },
  { source: "stage1/audit", pages: auditPages },
  { source: "stage1/hubs", pages: stage1HubPages },
  { source: "stage1/services", pages: servicePages },
  { source: "stage1/references", pages: referencePages },
  { source: "stage1/problems", pages: problemPages },
  { source: "stage1/problems-growth", pages: growthProblemPages },
  { source: "stage2/hubs", pages: stage2HubPages },
  { source: "stage2/comparisons", pages: comparisonPages },
  { source: "stage2/use-cases", pages: useCasePages },
  { source: "stage2/use-cases-growth", pages: growthUseCasePages },
  { source: "stage2/case-studies", pages: caseStudyPages },
  { source: "stage2/guides", pages: guidePages },
  { source: "stage2/guides-growth", pages: growthGuidePages },
  { source: "stage2/guides-demand", pages: demandGuidePages },
  { source: "stage3/hubs", pages: stage3HubPages },
  { source: "stage3/advanced-guides", pages: advancedGuidePages },
  { source: "stage3/technologies", pages: technologyPages },
  { source: "stage3/tools", pages: toolPages },
  { source: "stage3/tools-growth", pages: growthToolPages },
  { source: "stage3/locations", pages: locationPages },
];

const definedPages = pageGroups.flatMap((group) => [...group.pages]) satisfies ContentPage[];

// Indexation policy is applied centrally so the rule stays in one reviewable
// place instead of being spread across every content builder.
const allPages: ContentPage[] = definedPages.map(applyIndexationPolicy);

const sourceModuleByPageId = new Map<string, string>();
for (const group of pageGroups) {
  for (const page of group.pages) {
    sourceModuleByPageId.set(page.id, group.source);
  }
}

/** Content module a page is defined in, used to resolve its sitemap lastmod. */
export function getPageSourceModule(page: ContentPage): string | null {
  return sourceModuleByPageId.get(page.id) ?? null;
}

validateContentPages(allPages);

const byId = new Map(allPages.map((page) => [page.id, page] as const));
const byPath = new Map(allPages.map((page) => [buildPagePath(page), page] as const));
const byTranslationKey = new Map<string, ContentPage[]>();

for (const page of allPages) {
  const group = byTranslationKey.get(page.translationKey) ?? [];
  group.push(page);
  byTranslationKey.set(page.translationKey, group);
}

export function getAllPages() {
  return allPages;
}

export function getIndexablePages() {
  return allPages.filter((page) => page.indexable);
}

export function getLocaleHome(locale: Locale) {
  return allPages.find((page) => page.translationKey === "home" && page.locale === locale) ?? null;
}

export function getPageByPath(locale: Locale, segments: string[]) {
  return byPath.get(buildLocalizedPath(locale, segments)) ?? null;
}

export function findPage(locale: Locale, segments: string[]) {
  return byPath.get(buildLocalizedPath(locale, segments)) ?? null;
}

export function getRelatedPages(page: ContentPage) {
  return page.related
    .map((key) => getLocalizedPage(key, page.locale) ?? getAnyPageByTranslationKey(key))
    .filter((value): value is ContentPage => Boolean(value));
}

export function getLocalizedPage(translationKey: string, locale: Locale) {
  return (byTranslationKey.get(translationKey) ?? []).find((page) => page.locale === locale) ?? null;
}

export function getAlternatePage(page: ContentPage, targetLocale: Locale) {
  return (byTranslationKey.get(page.translationKey) ?? []).find((candidate) => candidate.locale === targetLocale) ?? null;
}

export function getAnyPageByTranslationKey(translationKey: string) {
  return (byTranslationKey.get(translationKey) ?? [])[0] ?? null;
}

export function getAlternatePages(page: ContentPage) {
  return (byTranslationKey.get(page.translationKey) ?? []).filter(
    (candidate) => candidate.id !== page.id,
  );
}

export function getPagesByType(pageType: PageType) {
  return allPages.filter((page) => page.pageType === pageType);
}

export function getSectionChildren(page: ContentPage) {
  if (page.pageType !== "hub" || page.segments.length === 0) {
    return [];
  }

  const sectionChildren = allPages
    .filter(
      (candidate) =>
        candidate.locale === page.locale &&
        candidate.pageType !== "hub" &&
        candidate.segments.length > 1 &&
        candidate.segments[0] === page.segments[0],
    );

  const childIds = new Set(sectionChildren.map((candidate) => candidate.id));
  const supplementalChildren = getRelatedPages(page).filter(
    (candidate) =>
      candidate.locale === page.locale &&
      candidate.pageType !== "hub" &&
      candidate.segments.length === 1 &&
      !childIds.has(candidate.id),
  );

  return [...sectionChildren, ...supplementalChildren]
    .sort((left, right) => left.breadcrumbLabel.localeCompare(right.breadcrumbLabel, page.locale));
}

export function getStaticRouteParams() {
  return allPages.map((page) => ({
    locale: page.locale,
    slug: page.segments,
  }));
}

export function getMigrationSummary() {
  const countsByType = allPages.reduce<Record<string, number>>((acc, page) => {
    acc[page.pageType] = (acc[page.pageType] ?? 0) + 1;
    return acc;
  }, {});

  const countsByLocale = allPages.reduce<Record<string, number>>((acc, page) => {
    acc[page.locale] = (acc[page.locale] ?? 0) + 1;
    return acc;
  }, {});

  return {
    totalPages: allPages.length,
    countsByType,
    countsByLocale,
  };
}

