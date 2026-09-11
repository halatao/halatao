// Safe to edit manually: normalized content types used by the registry and templates.

export type Locale = "cs" | "en";

export type Stage = 1 | 2 | 3;

export type TranslationAvailability = "required" | "optional" | "unavailable";

export type SearchIntent =
  | "commercial"
  | "transactional"
  | "decision"
  | "research";

export type PageType =
  | "home"
  | "hub"
  | "service"
  | "problem"
  | "comparison"
  | "use_case"
  | "case_study"
  | "reference"
  | "about"
  | "contact"
  | "guide"
  | "technology"
  | "tool"
  | "location"
  | "process"
  | "inquiry";

export interface LinkRecord {
  label: string;
  href: string;
}

export interface HeroCta extends LinkRecord {
  variant?: "primary" | "secondary";
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: HeroCta;
  secondaryCta?: HeroCta;
}

export interface PageSection {
  title: string;
  body: string[];
  bullets?: string[];
  listType?: "ordered" | "unordered";
}

export interface WorkflowStep {
  title: string;
  description: string;
  owner: string;
}

export interface WorkflowContent {
  title: string;
  description: string;
  steps: WorkflowStep[];
  exceptionNote: string;
}

export interface WorkAssetGroup {
  title: string;
  items: string[];
}

export interface WorkAsset {
  title: string;
  description: string;
  groups: WorkAssetGroup[];
  example: {
    title: string;
    body: string;
  };
  completionNote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FitBlock {
  for: string[];
  notFor: string[];
}

export interface PageCta {
  label: string;
  href: string;
  note: string;
}

export interface SeoFields {
  title: string;
  description: string;
  image?: string;
}

export interface JsonLdConfig {
  includeProfessionalService?: boolean;
  includePerson?: boolean;
  includeWebSite?: boolean;
  includeService?: boolean;
  includeFaq?: boolean;
  serviceType?: string;
}

export interface ContentPage {
  id: string;
  translationKey: string;
  translationAvailability: TranslationAvailability;
  stage: Stage;
  locale: Locale;
  pageType: PageType;
  slug: string;
  segments: string[];
  title: string;
  breadcrumbLabel: string;
  description: string;
  primaryQuery: string;
  intent: SearchIntent;
  hero: HeroContent;
  intro: string[];
  sections: PageSection[];
  workflow?: WorkflowContent;
  workAsset?: WorkAsset;
  faq: FAQItem[];
  related: string[];
  priorityLinks?: LinkRecord[];
  fit: FitBlock;
  cta: PageCta;
  seo: SeoFields;
  schema: JsonLdConfig;
  /**
   * Short label pair used by section hubs and by outward-facing shares.
   * Falls back to breadcrumbLabel + description when absent.
   */
  card?: { title: string; lead: string };
  /** Named capabilities of a delivered system, rendered as cards. */
  capabilities?: {
    title: string;
    lead?: string;
    items: ReadonlyArray<{ title: string; text: string }>;
  };
  /** Factual summary of a delivered project: type, role, stack, status. */
  projectFacts?: ReadonlyArray<{ label: string; value: string }>;
  /** Screenshots of the delivered system, rendered as a dedicated showcase band. */
  showcase?: {
    title: string;
    lead?: string;
    items: ReadonlyArray<{ image: string; alt: string; caption: string }>;
  };
  indexable: boolean;
  follow?: boolean;
  note?: string;
}

