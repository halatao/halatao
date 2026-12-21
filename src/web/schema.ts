// JSON-LD for the new site. Facts come from the visible page (src/web/page-facts.json, generated
// by scripts/design/page_facts.py) and from siteConfig, so the data never says more than the page.

import { siteConfig } from "@/lib/site";

import { type PageName, webPages } from "./meta";
import pageFacts from "./page-facts.json";

type Facts = {
  h1: string;
  crumbs?: { name: string; path: string }[];
  faq?: { q: string; a: string }[];
  checked?: string;
};

const facts = pageFacts as Record<PageName, Facts>;
const url = (path: string) => new URL(path, siteConfig.siteUrl).toString();

const PERSON_ID = url("/#person");
const BUSINESS_ID = url("/#business");
const WEBSITE_ID = url("/#website");

/** Services with the "od" prices shown in the site's menu on every page. */
const services: Partial<Record<PageName, { name: string; minPrice?: number }>> = {
  "Sluzba-systemy": { name: "Webové aplikace a interní systémy", minPrice: 14900 },
  "Sluzba-weby": { name: "Firemní weby a katalogy", minPrice: 6900 },
  "Sluzba-automatizace": { name: "Automatizace a propojení systémů", minPrice: 9900 },
  "Sluzba-prevzeti": { name: "Převzetí aplikace po jiném vývojáři" },
};

function offer(minPrice?: number) {
  if (!minPrice) return undefined;
  return {
    "@type": "Offer",
    priceCurrency: "CZK",
    price: minPrice,
    priceSpecification: { "@type": "PriceSpecification", minPrice, priceCurrency: "CZK" },
  };
}

function serviceNode(name: PageName) {
  const service = services[name]!;
  return {
    "@type": "Service",
    "@id": url(`${webPages[name].path}#service`),
    name: service.name,
    description: webPages[name].description,
    url: url(webPages[name].path),
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "Country", name: "Česko" },
    ...(service.minPrice ? { offers: offer(service.minPrice) } : {}),
  };
}

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Ondřej Halata",
  honorificPrefix: "Bc.",
  jobTitle: "Full-stack vývojář",
  description: "Vývojář webových aplikací a interních systémů z Ostravy.",
  url: url("/o-mne/"),
  image: url("/web/ondrej-halata.png"),
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phone,
  address: { "@type": "PostalAddress", addressLocality: "Ostrava", addressCountry: "CZ" },
  worksFor: { "@id": BUSINESS_ID },
  sameAs: siteConfig.sameAs,
};

const business = {
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: "Bc. Ondřej Halata",
  description: "Webové aplikace, interní systémy, firemní weby a automatizace pro firmy. Projekt řešíte přímo s vývojářem, od návrhu po provoz.",
  url: url("/"),
  image: url("/web/ondrej-halata.png"),
  email: siteConfig.email,
  telephone: siteConfig.phone,
  taxID: "21727236",
  identifier: { "@type": "PropertyValue", propertyID: "IČO", value: "21727236" },
  address: { "@type": "PostalAddress", addressLocality: "Ostrava", addressCountry: "CZ" },
  areaServed: [{ "@type": "City", name: "Ostrava" }, { "@type": "AdministrativeArea", name: "Moravskoslezský kraj" }, { "@type": "Country", name: "Česko" }],
  founder: { "@id": PERSON_ID },
  sameAs: siteConfig.sameAs,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Služby",
    itemListElement: (["Sluzba-systemy", "Sluzba-weby", "Sluzba-automatizace"] as const).map((name) => ({
      "@type": "Offer",
      priceCurrency: "CZK",
      price: services[name]!.minPrice,
      priceSpecification: { "@type": "PriceSpecification", minPrice: services[name]!.minPrice, priceCurrency: "CZK" },
      itemOffered: { "@id": url(`${webPages[name].path}#service`), "@type": "Service", name: services[name]!.name, url: url(webPages[name].path) },
    })),
  },
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: url("/"),
  name: "Ondřej Halata",
  inLanguage: "cs-CZ",
  publisher: { "@id": PERSON_ID },
};

function pageType(name: PageName): string {
  if (name === "Main") return "WebPage";
  if (name === "O-mne") return "ProfilePage";
  if (name === "Kontakt") return "ContactPage";
  if (name === "Reference" || name === "Sluzby" || name === "Pruvodce") return "CollectionPage";
  return "WebPage";
}

export function pageGraph(name: PageName) {
  const page = webPages[name];
  const f = facts[name];
  const pageUrl = url(page.path);
  const graph: Record<string, unknown>[] = [];

  const webPage: Record<string, unknown> = {
    "@type": pageType(name),
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: page.title,
    description: page.description,
    inLanguage: "cs-CZ",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": name === "O-mne" ? PERSON_ID : BUSINESS_ID },
  };
  if (name === "O-mne") webPage.mainEntity = { "@id": PERSON_ID };
  if (f.crumbs?.length) {
    webPage.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: f.crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: url(crumb.path),
      })),
    };
  }
  graph.push(webPage);

  // The identity nodes are on every page, so each page stands on its own for search engines and AI tools.
  graph.push(website, person, business);

  if (services[name]) {
    graph.push(serviceNode(name));
    webPage.mainEntity = { "@id": url(`${page.path}#service`) };
  }

  if (name === "Ostrava") {
    graph.push({
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Weby a aplikace na míru v Ostravě",
      description: page.description,
      url: pageUrl,
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "City", name: "Ostrava" },
    });
    webPage.mainEntity = { "@id": `${pageUrl}#service` };
  }

  if (name.startsWith("Pruvodce-") || name.startsWith("Reference-")) {
    graph.push({
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: f.h1,
      description: page.description,
      url: pageUrl,
      inLanguage: "cs-CZ",
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      image: url("/web/ondrej-halata.png"),
      ...(f.checked ? { dateModified: f.checked } : {}),
    });
    webPage.mainEntity = { "@id": `${pageUrl}#article` };
  }

  if (f.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      url: pageUrl,
      mainEntity: f.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
