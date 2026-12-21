import { isNoindexedByPolicy } from "../src/content/indexation";
import { getAllPages } from "../src/content/registry";
import { buildPagePath } from "../src/lib/routing";
import { isNewSitePage, migratePath, newSitePages } from "./site-migration";

export const canonicalOrigin = "https://www.halatao.cz" as const;

export const originPolicy = {
  canonicalProtocol: "https:" as const,
  canonicalHost: "www.halatao.cz" as const,
  redirectOrigins: [
    "http://halatao.cz",
    "http://www.halatao.cz",
    "https://halatao.cz",
  ] as const,
  absoluteLocation: true as const,
  composeOriginAndPathRedirectInOneHop: true as const,
  normalizeOriginForFiles: true as const,
} as const;

export const pathPolicy = {
  canonicalizeOnlyKnownHtmlRoutes: true as const,
  htmlTrailingSlash: true as const,
  removeIndexHtml: true as const,
  realFileHandling: "never-add-trailing-slash" as const,
  systemFiles: [
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt",
    "/apple-icon",
    "/icon.svg",
  ] as const,
  assetPrefixes: ["/_next/", "/og/", "/images/", "/fonts/", "/assets/", "/api/"] as const,
  assetExtensions: [
    "css",
    "js",
    "mjs",
    "map",
    "png",
    "jpg",
    "jpeg",
    "webp",
    "avif",
    "gif",
    "svg",
    "ico",
    "woff",
    "woff2",
    "ttf",
    "otf",
    "eot",
    "xml",
    "txt",
    "json",
    "pdf",
    "zip",
  ] as const,
} as const;

export type RedirectCategory = "legacy" | "canonicalization" | "content-merge";
export type RedirectStatus = 301 | 308;
export type RedirectQueryPolicy =
  | { query: "preserve" }
  | { query: "drop"; queryReason: string };

type RedirectRuleBase = {
  category: RedirectCategory;
  reason: string;
  status: RedirectStatus;
  allowNonIndexableTarget?: boolean;
  nonIndexableTargetReason?: string;
} & RedirectQueryPolicy;

export type ExactSeoRedirectRule = RedirectRuleBase & {
  kind: "exact";
  source: `/${string}`;
  target: `/${string}`;
};

/**
 * A constrained prefix rule. Only explicitly enumerated suffixes match, so a
 * provider integration cannot turn an unknown legacy path into an unknown
 * canonical target. `expandSeoRedirectRules` converts it to exact rules.
 */
export type PrefixSeoRedirectRule = RedirectRuleBase & {
  kind: "prefix";
  sourcePrefix: `/${string}/`;
  targetPrefix: `/${string}/`;
  allowedSuffixes: readonly string[];
};

export type SeoRedirectRule = ExactSeoRedirectRule | PrefixSeoRedirectRule;

export type SeoRedirectManifest = {
  version: 1;
  canonicalOrigin: typeof canonicalOrigin;
  originPolicy: typeof originPolicy;
  pathPolicy: typeof pathPolicy;
  htmlTrailingSlash: true;
  defaultStatus: 308;
  defaultQueryPolicy: "preserve";
  rules: readonly SeoRedirectRule[];
};

export type ExpandedSeoRedirectRule = Omit<ExactSeoRedirectRule, "kind"> & {
  kind: "exact";
  expandedFromPrefix: boolean;
};

export const nonRegistryHtmlRoutes = [
  {
    path: "/privacy-policy/",
    indexable: true,
    sourceFile: "src/app/(legal)/privacy-policy/page.tsx",
  },
  {
    path: "/data-deletion/",
    indexable: true,
    sourceFile: "src/app/(legal)/data-deletion/page.tsx",
  },
] as const;

type ExactRuleOptions = {
  status?: RedirectStatus;
  allowNonIndexableTarget?: boolean;
  nonIndexableTargetReason?: string;
  query?: RedirectQueryPolicy["query"];
  queryReason?: string;
};

function exactRedirect(
  source: `/${string}`,
  target: `/${string}`,
  category: RedirectCategory,
  reason: string,
  options: ExactRuleOptions = {},
): ExactSeoRedirectRule {
  const queryPolicy: RedirectQueryPolicy =
    options.query === "drop"
      ? {
          query: "drop",
          queryReason: options.queryReason ?? "",
        }
      : { query: "preserve" };

  return {
    kind: "exact",
    source,
    target,
    category,
    reason,
    status: options.status ?? 308,
    ...queryPolicy,
    ...(options.allowNonIndexableTarget
      ? {
          allowNonIndexableTarget: true,
          nonIndexableTargetReason: options.nonIndexableTargetReason,
        }
      : {}),
  };
}

function canonicalAliases(path: `/${string}/`) {
  return [
    path.slice(0, -1) as `/${string}`,
    `${path}index.html` as `/${string}`,
  ] as const;
}

function htmlPathVariants(path: `/${string}/`) {
  return [
    path.slice(0, -1) as `/${string}`,
    path,
    `${path}index.html` as `/${string}`,
  ] as const;
}

const nonIndexableTargetReasons = new Map<string, string>([
  [
    "/cs/audit-automatizace/",
    "The audit is an intentional noindex,follow conversion page that remains reachable through canonical and legacy URL variants.",
  ],
  [
    "/cs/kontakt/dekuji/",
    "Canonical path normalization and the historical automation thank-you URL must still reach the intentional noindex thank-you page.",
  ],
  [
    "/en/discuss-your-project/thank-you/",
    "Canonical path normalization must still reach the intentional noindex English thank-you page.",
  ],
]);

// Pages withdrawn by the central indexation policy still need their redirects:
// a legacy or non-slash URL must resolve in one hop whether or not the target is
// indexed. The justification is the policy itself, so each such target is seeded
// here instead of needing a hand-written entry above. Explicit entries win.
const policyNoindexReason =
  "Withdrawn from the index by the central indexation policy (src/content/indexation.ts); the route stays reachable and still needs a one-hop redirect.";

for (const page of getAllPages()) {
  if (!isNoindexedByPolicy(page)) {
    continue;
  }

  const path = buildPagePath(page);
  if (!nonIndexableTargetReasons.has(path)) {
    nonIndexableTargetReasons.set(path, policyNoindexReason);
  }
}

function targetOptions(target: string, indexable: boolean): ExactRuleOptions {
  if (indexable) {
    return {};
  }

  const reason = nonIndexableTargetReasons.get(target);
  if (!reason) {
    throw new Error(`Missing redirect justification for non-indexable target '${target}'.`);
  }

  return {
    allowNonIndexableTarget: true,
    nonIndexableTargetReason: reason,
  };
}

const rootRules: ExactSeoRedirectRule[] = [
  exactRedirect(
    "/",
    "/cs/",
    "canonicalization",
    "Use the Czech homepage as the single default homepage; the static root remains only a noindex fallback until edge activation.",
  ),
  exactRedirect(
    "/index.html",
    "/cs/",
    "canonicalization",
    "Remove the root index filename and resolve directly to the default Czech homepage in one hop.",
  ),
];

const activePages = getAllPages()
  .map((page) => ({
    locale: page.locale,
    path: buildPagePath(page) as `/${string}/`,
    indexable: page.indexable,
  }))
  .sort((left, right) => left.path.localeCompare(right.path));

const activeRouteCanonicalizationRules: ExactSeoRedirectRule[] = [
  ...activePages.flatMap((page) =>
    canonicalAliases(page.path).map((source) =>
      exactRedirect(
        source,
        page.path,
        "canonicalization",
        "Normalize an active HTML route to its trailing-slash canonical path.",
        targetOptions(page.path, page.indexable),
      ),
    ),
  ),
  ...nonRegistryHtmlRoutes.flatMap((route) =>
    canonicalAliases(route.path).map((source) =>
      exactRedirect(
        source,
        route.path,
        "canonicalization",
        "Normalize an active non-registry HTML route to its trailing-slash canonical path.",
      ),
    ),
  ),
];

const legacyCzRules: ExactSeoRedirectRule[] = activePages
  .filter((page) => page.locale === "cs")
  .flatMap((page) => {
    const suffix = page.path.slice("/cs/".length);
    const legacyPath = (suffix ? `/cz/${suffix}` : "/cz/") as `/${string}/`;

    return htmlPathVariants(legacyPath).map((source) =>
      exactRedirect(
        source,
        page.path,
        "legacy",
        "Map an explicitly inventoried legacy Czech locale route directly to its active /cs/ counterpart.",
        targetOptions(page.path, page.indexable),
      ),
    );
  });

type HistoricalHtmlRoute = {
  source: `/${string}/`;
  target: `/${string}/`;
  category: RedirectCategory;
  reason: string;
};

const historicalHtmlRoutes: readonly HistoricalHtmlRoute[] = [
  {
    source: "/cs/popsat-projekt/",
    target: "/cs/kontakt/",
    category: "content-merge",
    reason: "Merge the duplicate Czech project inquiry page into the canonical contact and inquiry page.",
  },
  {
    source: "/cs/sluzby/ai-automatizace-a-integrace/",
    target: "/cs/sluzby/automatizace-a-integrace/",
    category: "content-merge",
    reason: "Merge AI automation into the primary Czech automation and integrations service.",
  },
  {
    source: "/en/services/ai-automation-and-integrations/",
    target: "/en/services/automations-and-integrations/",
    category: "content-merge",
    reason: "Merge AI automation into the primary English automation and integrations service.",
  },
  {
    source: "/cs/priklady/b2b-klientsky-portal/",
    target: "/cs/priklady/klientsky-portal/",
    category: "content-merge",
    reason: "Consolidate overlapping Czech client-portal use cases into the broader intent owner.",
  },
  {
    source: "/en/use-cases/b2b-client-portal/",
    target: "/en/use-cases/client-portal-development/",
    category: "content-merge",
    reason: "Consolidate overlapping English client-portal use cases into the broader intent owner.",
  },
  {
    source: "/cs/priklady/dashboard-pro-management/",
    target: "/cs/priklady/reporting-dashboard/",
    category: "content-merge",
    reason: "Consolidate overlapping Czech management-dashboard use cases into the reporting-dashboard intent owner.",
  },
  {
    source: "/en/use-cases/management-dashboard/",
    target: "/en/use-cases/reporting-dashboard-development/",
    category: "content-merge",
    reason: "Consolidate overlapping English management-dashboard use cases into the reporting-dashboard intent owner.",
  },
  {
    source: "/cs/lokace/",
    target: "/cs/lokality/",
    category: "legacy",
    reason: "Replace the former Czech location taxonomy name with the canonical location hub.",
  },
  ...["praha", "brno", "ostrava"].map((slug) => ({
    source: `/cs/lokace/${slug}/` as `/${string}/`,
    target: `/cs/lokality/${slug}/` as `/${string}/`,
    category: "legacy" as const,
    reason: "Replace a known former Czech location route with its existing canonical city page.",
  })),
  {
    source: "/automatizace/",
    target: "/cs/sluzby/automatizace-a-integrace/",
    category: "legacy",
    reason: "Move the former standalone automation landing page to the canonical Czech service page.",
  },
  {
    source: "/en/templates/internal-tool-scope-worksheet-2/",
    target: "/en/templates/internal-tool-scope-worksheet/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing template.",
  },
  {
    source: "/cs/pruvodce/jak-nacenit-prevzeti-aplikace-2/",
    target: "/cs/pruvodce/jak-nacenit-prevzeti-aplikace/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing guide.",
  },
  {
    source: "/cs/technologie-1/",
    target: "/cs/technologie/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing technology hub.",
  },
  {
    source: "/en/services-1/",
    target: "/en/services/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing services hub.",
  },
  {
    source: "/en/templates/release-process-stabilization-checklist-2/",
    target: "/en/templates/release-process-stabilization-checklist/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing template.",
  },
  {
    source: "/cs/problemy/potrebujeme-klientsky-portal-2/",
    target: "/cs/problemy/potrebujeme-klientsky-portal/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing problem page.",
  },
  {
    source: "/cs/pruvodce/jak-poznat-ze-aplikace-opravdu-potrebuje-rewrite/-2/",
    target: "/cs/pruvodce/jak-poznat-ze-aplikace-opravdu-potrebuje-rewrite/",
    category: "legacy",
    reason: "Resolve a reported GSC malformed nested-suffix 404 to the existing guide.",
  },
  {
    source: "/en/templates/checklist-for-migrating-from-spreadsheets-to-an-internal-tool-2/",
    target: "/en/templates/checklist-for-migrating-from-spreadsheets-to-an-internal-tool/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing template.",
  },
  {
    source: "/en/templates/checklist-for-migrating-from-spreadsheets-to-an-internal-tool/-2/",
    target: "/en/templates/checklist-for-migrating-from-spreadsheets-to-an-internal-tool/",
    category: "legacy",
    reason: "Resolve a reported GSC malformed nested-suffix 404 to the existing template.",
  },
  {
    source: "/cs/problemy/potrebujeme-prevzit-rozpracovanou-aplikaci/-2/",
    target: "/cs/problemy/potrebujeme-prevzit-rozpracovanou-aplikaci/",
    category: "legacy",
    reason: "Resolve a reported GSC malformed nested-suffix 404 to the existing problem page.",
  },
  {
    source: "/cs/sluzby/vyvoj-webovych-aplikaci-na-miru-2/",
    target: "/cs/sluzby/vyvoj-webovych-aplikaci-na-miru/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing service page.",
  },
  {
    source: "/en/comparisons/custom-web-app-vs-saas-tool-2/",
    target: "/en/comparisons/custom-web-app-vs-saas-tool/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing comparison.",
  },
  {
    source: "/cs/pruvodce/kdy-se-vyplati-automatizace-procesu/-2/",
    target: "/cs/pruvodce/kdy-se-vyplati-automatizace-procesu/",
    category: "legacy",
    reason: "Resolve a reported GSC malformed nested-suffix 404 to the existing guide.",
  },
  {
    source: "/en/comparisons/-1/",
    target: "/en/comparisons/",
    category: "legacy",
    reason: "Resolve a reported GSC malformed hub suffix 404 to the canonical comparisons hub.",
  },
  {
    source: "/cs/srovnani/interni-system-vs-excel-a-email-2/",
    target: "/cs/srovnani/interni-system-vs-excel-a-email/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing comparison.",
  },
  {
    source: "/cs/sluzby/prevzeti-a-rozvoj-existujici-aplikace-2/",
    target: "/cs/sluzby/prevzeti-a-rozvoj-existujici-aplikace/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing service page.",
  },
  {
    source: "/en/templates/api-integration-checklist-2/",
    target: "/en/templates/api-integration-checklist/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing template.",
  },
  {
    source: "/cs/pripadovky/interni-nastroj-pro-operativu-2/",
    target: "/cs/pripadovky/interni-nastroj-pro-operativu/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing case study.",
  },
  {
    source: "/en/guides/how-to-run-an-app-takeover-audit-2/",
    target: "/en/guides/how-to-run-an-app-takeover-audit/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing guide.",
  },
  {
    source: "/cs/pruvodce/jak-odhalit-rucni-prepisovani-dat-2/",
    target: "/cs/pruvodce/jak-odhalit-rucni-prepisovani-dat/",
    category: "legacy",
    reason: "Resolve a reported GSC duplicate-suffix 404 to the existing guide.",
  },
  {
    source: "/cs/priklady/workflow-poptavka-nabidka-realizace/",
    target: "/cs/priklady/system-pro-poptavky-nabidky-a-realizaci/",
    category: "content-merge",
    reason: "Consolidate the duplicate Czech request-offer-delivery use case into the intent owner.",
  },
  {
    source: "/en/use-cases/request-offer-delivery-workflow/",
    target: "/en/use-cases/system-for-requests-offers-and-delivery/",
    category: "content-merge",
    reason: "Consolidate the duplicate English request-offer-delivery use case into the intent owner.",
  },
  {
    source: "/cs/problemy/poptavky-nabidky-a-realizace-v-tabulkach-a-emailu/",
    target: "/cs/problemy/poptavky-nabidky-a-realizace-v-excelu-a-emailu/",
    category: "content-merge",
    reason: "Consolidate the duplicate Czech spreadsheets-and-email problem page into the pain-intent owner.",
  },
  {
    source: "/en/problems/requests-offers-and-delivery-in-spreadsheets/",
    target: "/en/problems/requests-offers-and-delivery-in-spreadsheets-and-email/",
    category: "content-merge",
    reason: "Consolidate the duplicate English spreadsheets problem page into the pain-intent owner.",
  },
  {
    source: "/cs/sluzby/system-pro-rizeni-poptavek-nabidek-a-realizace/",
    target: "/cs/sluzby/system-pro-rizeni-poptavek-a-zakazek/",
    category: "content-merge",
    reason: "Consolidate the duplicate Czech request-offer-delivery service into the transactional intent owner.",
  },
  {
    source: "/en/services/request-offer-delivery-system/",
    target: "/en/services/sales-offers-and-job-tracking-system/",
    category: "content-merge",
    reason: "Consolidate the duplicate English request-offer-delivery service into the transactional intent owner.",
  },
];

const historicalHtmlRules = historicalHtmlRoutes.flatMap((route) =>
  htmlPathVariants(route.source).map((source) =>
    exactRedirect(source, route.target, route.category, route.reason),
  ),
);

const mergedInquiryThankYouRules = htmlPathVariants("/cs/popsat-projekt/dekuji/").map((source) =>
  exactRedirect(
    source,
    "/cs/kontakt/dekuji/",
    "content-merge",
    "Move the Czech inquiry confirmation below the consolidated contact page.",
    targetOptions("/cs/kontakt/dekuji/", false),
  ),
);

const fileLikeLegacyRules: ExactSeoRedirectRule[] = [
  exactRedirect(
    "/automatizace/dekuji.html",
    "/cs/kontakt/dekuji/",
    "legacy",
    "Move the historical automation form completion URL to the intentional noindex thank-you page.",
    targetOptions("/cs/kontakt/dekuji/", false),
  ),
];

// Legacy and content-merge rules were written when their English targets were
// still indexed. The indexation policy withdrew those targets, but the rules must
// keep resolving in one hop, so the policy grants them the exception centrally
// rather than requiring 36 hand-edited rule definitions. Rules that already carry
// their own justification are left untouched.
function allowPolicyNoindexTargets(
  rules: readonly SeoRedirectRule[],
): readonly SeoRedirectRule[] {
  return rules.map((rule) => {
    if (rule.kind !== "exact" || rule.allowNonIndexableTarget) {
      return rule;
    }

    const reason = nonIndexableTargetReasons.get(rule.target);
    if (!reason || reason !== policyNoindexReason) {
      return rule;
    }

    return {
      ...rule,
      allowNonIndexableTarget: true,
      nonIndexableTargetReason: reason,
    };
  });
}

export const seoRedirectManifest: SeoRedirectManifest = {
  version: 1,
  canonicalOrigin,
  originPolicy,
  pathPolicy,
  htmlTrailingSlash: true,
  defaultStatus: 308,
  defaultQueryPolicy: "preserve",
  rules: migrateToNewSite(
    expandSeoRedirectRules({
      rules: allowPolicyNoindexTargets([
        ...rootRules,
        ...activeRouteCanonicalizationRules,
        ...legacyCzRules,
        ...historicalHtmlRules,
        ...mergedInquiryThankYouRules,
        ...fileLikeLegacyRules,
      ]),
    } as SeoRedirectManifest),
  ),
};

/**
 * Rewrites the old site's redirects for the new site (config/site-migration.ts):
 * - every old redirect keeps its source but lands on the new page in one hop,
 * - every old page (both languages, with and without slash or index.html) redirects (301),
 * - new pages get their slash and index.html aliases (308),
 * - nothing redirects away from a page of the new site.
 */
function migrateToNewSite(legacyRules: readonly ExpandedSeoRedirectRule[]): ExactSeoRedirectRule[] {
  const isLegalRoute = (path: string) => nonRegistryHtmlRoutes.some((route) => route.path === path);
  const isLivePage = (path: string) => isNewSitePage(path) || isLegalRoute(path);
  const legacyTarget = new Map<string, string>(legacyRules.map((rule) => [rule.source, rule.target]));
  const resolveLegacy = (path: string) => {
    for (let hops = 0; legacyTarget.has(path) && hops < 10; hops += 1) path = legacyTarget.get(path)!;
    return path;
  };
  const migrationReason = "Moved to the new single-language site (FINALNI_STRUKTURA_WEBU.md, section 3).";
  const rules = new Map<string, ExactSeoRedirectRule>();
  const add = (rule: ExactSeoRedirectRule) => {
    if (!isLivePage(rule.source) && rule.source !== rule.target && !rules.has(rule.source)) rules.set(rule.source, rule);
  };

  for (const path of newSitePages) {
    if (path === "/") continue;
    for (const source of canonicalAliases(path)) {
      add(exactRedirect(source, path, "canonicalization", "Normalize a new-site page to its trailing-slash canonical path."));
    }
  }
  add(exactRedirect("/index.html", "/", "canonicalization", "Remove the root index filename."));

  for (const rule of legacyRules) {
    const finalTarget = migratePath(resolveLegacy(rule.target), isLegalRoute);
    // Rules that still end on a legal page keep their meaning; all others become migration redirects.
    const unchanged = isLegalRoute(finalTarget);
    add(
      exactRedirect(
        rule.source,
        finalTarget,
        unchanged || rule.category !== "canonicalization" ? rule.category : "legacy",
        unchanged ? rule.reason : migrationReason,
        {
          status: unchanged ? rule.status : 301,
          query: rule.query,
          ...(rule.query === "drop" ? { queryReason: (rule as { queryReason?: string }).queryReason } : {}),
        },
      ),
    );
  }

  for (const page of getAllPages()) {
    const path = buildPagePath(page) as `/${string}/`;
    if (isLivePage(path)) continue;
    for (const source of htmlPathVariants(path)) {
      add(exactRedirect(source, migratePath(path), "legacy", migrationReason, { status: 301 }));
    }
  }
  return [...rules.values()];
}

export function expandSeoRedirectRules(
  manifest: SeoRedirectManifest = seoRedirectManifest,
): readonly ExpandedSeoRedirectRule[] {
  return manifest.rules.flatMap((rule): ExpandedSeoRedirectRule[] => {
    if (rule.kind === "exact") {
      return [{ ...rule, expandedFromPrefix: false }];
    }

    return rule.allowedSuffixes.map((suffix) => ({
      kind: "exact" as const,
      source: `${rule.sourcePrefix}${suffix}` as `/${string}`,
      target: `${rule.targetPrefix}${suffix}` as `/${string}`,
      category: rule.category,
      reason: rule.reason,
      status: rule.status,
      query: rule.query,
      ...(rule.query === "drop" ? { queryReason: rule.queryReason } : {}),
      ...(rule.allowNonIndexableTarget
        ? {
            allowNonIndexableTarget: true,
            nonIndexableTargetReason: rule.nonIndexableTargetReason,
          }
        : {}),
      expandedFromPrefix: true,
    }));
  });
}
