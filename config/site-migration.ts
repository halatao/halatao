// Moving from the bilingual /cs/ + /en/ site to the new single-language site (src/app/(web)).
// Every old address, and every redirect that used to point at one, ends on a new page in one hop.

import { plannedMigration } from "./planned-migration";

/** Pages of the new site (canonical, trailing slash). */
export const newSitePages = [
  "/",
  "/o-mne/",
  "/kontakt/",
  "/reference/",
  "/reference/realio/",
  "/reference/emamky-a-novinex/",
  "/reference/pripravim/",
  "/sluzby/",
  "/sluzby/webove-aplikace-a-systemy/",
  "/sluzby/firemni-weby/",
  "/sluzby/automatizace/",
  "/sluzby/prevzeti-aplikace/",
  "/ostrava/",
  "/pruvodce/",
  "/pruvodce/kolik-stoji-webove-stranky/",
  "/pruvodce/kolik-stoji-webova-aplikace/",
  "/pruvodce/jak-prevzit-aplikaci/",
  "/pruvodce/import-do-pohody/",
  "/pruvodce/evidence-zakazek-bez-excelu/",
  "/pruvodce/automaticke-zpracovani-poptavek/",
] as const satisfies readonly `/${string}`[];

export type NewSitePage = (typeof newSitePages)[number];

const newPageSet = new Set<string>(newSitePages);

/** Old pages the plan does not list (noindex utility pages); they go to their closest new page. */
const unlistedOldPages: Readonly<Record<string, `/${string}`>> = {
  "/cs/kontakt/dekuji/": "/kontakt/",
  "/cs/audit-automatizace/": "/sluzby/automatizace/",
};

export function isNewSitePage(path: string) {
  return newPageSet.has(path);
}

/**
 * The new address for an old one. English pages were noindex and have no counterpart,
 * so they go to the homepage (plan, section 3). Throws for an old Czech address the plan
 * does not cover, so nothing is redirected by guesswork.
 */
export function migratePath(path: string, keep: (path: string) => boolean = () => false): `/${string}` {
  if (isNewSitePage(path) || keep(path)) return path as `/${string}`;
  const planned = plannedMigration[path] ?? unlistedOldPages[path];
  if (planned) return planned;
  if (path === "/en/" || path.startsWith("/en/")) return "/";
  throw new Error(`No new address for old page '${path}'. Add it to config/planned-migration.ts.`);
}
