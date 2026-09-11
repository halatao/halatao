// Generated content: representative case studies. Safe to edit manually.

import { buildInquiryHref, definePage } from "@/content/builders";
import type { ContentPage, FAQItem, Locale } from "@/content/types";

type CaseStudySeed = {
  translationKey: string;
  locale: Locale;
  slug: string;
  title: string;
  breadcrumbLabel: string;
  description: string;
  primaryQuery: string;
  heroTitle: string;
  heroSubtitle: string;
  intro: string[];
  situation: string[];
  approach: string[];
  outcome: string[];
  faq: FAQItem[];
  related: string[];
  translationAvailability?: ContentPage["translationAvailability"];
  /**
   * Set for a project that can be shown openly - an own product with a public
   * demo rather than an anonymised client scenario. It swaps the framing copy,
   * which would otherwise claim the page is anonymised.
   */
  showable?: boolean;
  /** Public demo URL, offered as the hero's secondary action. */
  demoUrl?: string;
  demoLabel?: string;
  card?: { title: string; lead: string };
  /** Opening sentence of the situation section; falls back to the framing note. */
  situationLead?: string;
  approachLead?: string;
  fitFor?: string[];
  fitNot?: string[];
  /** Concrete capabilities of the delivered system. */
  capabilities?: ContentPage["capabilities"];
  showcase?: ContentPage["showcase"];
  projectFacts?: ContentPage["projectFacts"];
};

function caseStudy(seed: CaseStudySeed): ContentPage {
  const isCs = seed.locale === "cs";
  const framing = seed.showable
    ? {
        situation: isCs
          ? "Projekt je veřejně dostupný, takže popis vychází z konkrétního systému a jeho skutečného rozsahu, ne z obecného scénáře."
          : "The project is publicly available, so the description covers a specific system and its real scope rather than a generic scenario.",
        note: isCs
          ? "Veřejně dostupný projekt; popis vychází ze skutečného systému."
          : "Publicly available project; the description reflects the real system.",
      }
    : {
        situation: isCs
          ? "Jde o reprezentativní anonymizovaný scénář založený na reálných typech projektu a problému, ne o marketingově přikrášlenou referenci."
          : "This is a representative anonymised scenario based on real project patterns, not an inflated marketing story.",
        note: isCs
          ? "Reprezentativní anonymizovaný scénář bez vymyšlených klientských čísel."
          : "Representative anonymised scenario with no invented client metrics.",
      };

  return definePage({
    translationKey: seed.translationKey,
    stage: 2,
    locale: seed.locale,
    pageType: "case_study",
    slug: seed.slug,
    segments: [isCs ? "pripadovky" : "case-studies", seed.slug],
    title: seed.title,
    breadcrumbLabel: seed.breadcrumbLabel,
    description: seed.description,
    primaryQuery: seed.primaryQuery,
    intent: "commercial",
    hero: {
      eyebrow: isCs ? "Případovka" : "Case study",
      title: seed.heroTitle,
      subtitle: seed.heroSubtitle,
      primaryCta: {
        label: isCs ? "Popsat podobný projekt" : "Discuss a similar project",
        href: buildInquiryHref(seed.locale),
      },
      ...(seed.demoUrl
        ? {
            secondaryCta: {
              label: seed.demoLabel ?? (isCs ? "Otevřít živou ukázku" : "Open the live demo"),
              href: seed.demoUrl,
            },
          }
        : {}),
    },
    intro: seed.intro,
    sections: [
      {
        title: isCs ? "Výchozí situace" : "Starting situation",
        body: [seed.situationLead ?? framing.situation],
        bullets: seed.situation,
      },
      {
        title: isCs ? "Jak je to postavené" : "How it is built",
        body: seed.approachLead ? [seed.approachLead] : [],
        bullets: seed.approach,
      },
      {
        title: isCs ? "Co se změnilo" : "What changed",
        body: [],
        bullets: seed.outcome,
      },
    ],
    faq: seed.faq,
    related: seed.related,
    fit: {
      // Deliberately not the outcome bullets: those already appear in their own
      // section, and repeating them here reads as padding.
      for: seed.fitFor ?? seed.outcome,
      notFor: seed.fitNot ?? (isCs ? ["hledání nafouknutých marketingových metrik"] : ["inflated vanity-metric storytelling"]),
    },
    seo: { title: seed.title, description: seed.description },
    schema: { includeFaq: true },
    indexable: true,
    ...(seed.card ? { card: seed.card } : {}),
    ...(seed.capabilities ? { capabilities: seed.capabilities } : {}),
    ...(seed.showcase ? { showcase: seed.showcase } : {}),
    ...(seed.projectFacts ? { projectFacts: seed.projectFacts } : {}),
    ...(seed.translationAvailability ? { translationAvailability: seed.translationAvailability } : {}),
    note: framing.note,
  });
}

export const caseStudyPages: ContentPage[] = [
  caseStudy({
    translationKey: "case-study-publishing-platform",
    locale: "cs",
    slug: "publikacni-platforma-pro-dva-magaziny",
    translationAvailability: "unavailable",
    showable: true,
    demoUrl: "https://emamky.cz/",
    demoLabel: "Otevřít eMamky",
    card: { title: "Jedna platforma, dva magazíny", lead: "Společné technické řešení pro dva klientské obsahové weby." },
    title: "Redakční systém pro dva magazíny | Bc. Ondřej Halata",
    breadcrumbLabel: "Případovka: redakční systém pro dva klientské magazíny",
    description: "Redakční systém, ze kterého běží dva veřejné magazíny. Společná správa obsahu, multi-tenant datový model a vlastní zaměření i vzhled pro každý web.",
    primaryQuery: "redakční systém",
    heroTitle: "Redakční systém, ze kterého běží dva magazíny",
    heroSubtitle: "Publikační platforma s redakčním rozhraním, ze které běží eMamky i Novinex. Každý web má vlastní obsah a zaměření, technický základ je společný.",
    projectFacts: [
      { label: "Typ", value: "Publikační platforma" },
      { label: "Vztah", value: "Klientská realizace, dva weby v provozu" },
      { label: "Role", value: "Technická realizace a provoz" },
      { label: "Technologie", value: ".NET 10 · ASP.NET Core · Next.js" },
    ],
    intro: [
      "Postavit web dvakrát je nejrychlejší začátek a nejdražší pokračování: každá oprava se dělá dvakrát a weby se během roku rozejdou.",
      "Zvolil jsem jednu platformu připravenou na více webů od začátku. Moje role byla technická realizace a provoz, redakční obsah tvoří klient.",
    ],
    situationLead: "Klient chtěl spustit druhý magazín s jiným čtenářem i vizuální linkou a stál před rozhodnutím, jestli postavit druhý web, nebo rozšířit ten první na platformu. K tomu potřeboval plnou redakční správu bez zásahu vývojáře.",
    situation: [],
    approachLead: "Tři rozhodnutí, která drží dva weby nad jedním kódem.",
    approach: [
      "Multi-tenant datový model na úrovni entity Website, ne oddělená databáze pro každý web. Třetí magazín je pak konfigurace, ne nový projekt.",
      "Společné jádro pro články, kategorie, štítky, média a související obsah. Vizuální podoba a obsah zůstávají webu vlastní.",
      "Reklamní plochy a měření čtenosti jsou součástí platformy, ne dodatečné skripty vložené do šablony.",
    ],
    outcome: [
      "dva veřejné magazíny nad jedním kódem a jednou databází",
      "oprava nebo nová funkce se dělá jednou a projeví se na obou webech",
      "redakce pracuje samostatně bez zásahu vývojáře",
      "třetí web je konfigurace, ne nový projekt",
    ],
    capabilities: {
      title: "Co platforma umí",
      lead: "Redakce si vystačí sama, od napsání článku po vyhodnocení čtenosti.",
      items: [
        { title: "Redakční správa", text: "Články včetně plánovaného vydání, kategorie a štítky zvlášť pro každý web." },
        { title: "Média a obsah", text: "Knihovna obrázků navázaná na článek, související články a informační stránky v patičce." },
        { title: "Komunita a inzerce", text: "Komentáře pod články a reklamní plochy vkládané do výpisů i detailu." },
        { title: "Měření", text: "Čtenost jednotlivých článků jako součást platformy, ne dodatečný skript." },
      ],
    },
    showcase: {
      title: "Jak to vypadá",
      items: [
        { image: "/work/emamky.png", alt: "eMamky - magazín pro rodiče", caption: "eMamky: obsah pro rodiče, vlastní kategorie a vizuální linka." },
        { image: "/work/novinex.png", alt: "Novinex - zpravodajský magazín", caption: "Novinex: jiné zaměření i čtenář, stejná platforma pod tím." },
      ],
    },
    faq: [
      {
        question: "Kdy se vyplatí redakční systém na míru místo hotového CMS?",
        answer: "Ve chvíli, kdy má vzniknout víc než jeden web nebo má obsah vlastní strukturu, kterou šablona neunese. U jednoho webu bez výhledu na další je hotová platforma levnější a rychlejší.",
      },
      {
        question: "Můžeme platformu použít pro víc než dva weby?",
        answer: "Ano, přesně na to je stavěná. Datový model je multi-tenant na úrovni webu, takže třetí magazín je konfigurace a vlastní obsah, ne nový projekt. Sdílí se datový model a logika, ne vzhled: eMamky i Novinex mají vlastní zaměření, kategorie i vizuální linku.",
      },
      {
        question: "Zvládne správu redakce bez vývojáře?",
        answer: "Ano. Články, kategorie, štítky, média, související obsah i informační stránky v patičce se spravují z redakčního rozhraní. Zásah do kódu potřebuje až nová funkce.",
      },
      {
        question: "Jakou část jste dodával?",
        answer: "Technickou realizaci a provoz: datový model, API, veřejný web, redakční rozhraní a nasazení. Redakční obsah a jeho směřování je na klientovi.",
      },
    ],
    related: [
      "service-custom-web-app-development",
      "service-company-websites",
      "use-case-internal-admin-system",
      "guide-how-to-scope-a-custom-web-application",
      "references",
      "inquiry",
    ],
  }),
  caseStudy({
    translationKey: "case-study-ai-listing-studio",
    locale: "cs",
    slug: "ai-aplikace-pro-pripravu-nabidek",
    translationAvailability: "unavailable",
    showable: true,
    demoUrl: "https://pripravim.cz/",
    demoLabel: "Otevřít Připravím.cz",
    card: { title: "AI pro přípravu obsahu", lead: "Od fotografií a údajů k vizualizacím, textům a videu." },
    title: "AI aplikace pro přípravu nabídek | Bc. Ondřej Halata",
    breadcrumbLabel: "Případovka: AI aplikace pro přípravu realitních nabídek",
    description: "Případovka AI aplikace na míru: z fotografií a poznámky vzniká potvrzený profil nemovitosti, vizualizace, text inzerátu a video. Návrh workflow, ne katalog modelů.",
    primaryQuery: "vývoj ai aplikace na míru",
    heroTitle: "AI je uvnitř pracovního postupu, ne vedle něj",
    heroSubtitle: "Aplikace, ve které z fotografií a poznámky vznikne hotová realitní nabídka. Model navrhuje, člověk potvrzuje fakta.",
    projectFacts: [
      { label: "Typ", value: "AI aplikace na míru" },
      { label: "Vztah", value: "Vlastní produkt v provozu" },
      { label: "Role", value: "Návrh, vývoj, provoz" },
      { label: "Technologie", value: "TypeScript · Next.js · Python · PostgreSQL" },
    ],
    intro: [
      "Nasadit model je práce na odpoledne. Těžké je udělat z něj nástroj, který někdo použije v ostrém provozu, aniž by kontroloval každý výstup a aniž by si nechal do nabídky propsat nepravdu.",
      "Cílovým uživatelem je i šedesátiletý makléř s vlastním zavedeným postupem. To určilo návrh víc než volba modelu.",
    ],
    situationLead: "Makléř má po prohlídce desítky fotografií a pár poznámek. Mezi tím a hotovou nabídkou leží práce, kterou dělá u každé zakázky znovu: skládá údaje, píše text, přepíná mezi nástroji. Generické AI nástroje mu vracely výstupy, které nešlo pustit ven bez přepsání.",
    situation: [],
    approachLead: "Tři rozhodnutí, která oddělují použitelný nástroj od dema.",
    approach: [
      "Model navrhuje, člověk potvrzuje. Fakta, cena, oprávnění a publikace jsou deterministické nebo schvalované; model o nich nerozhoduje.",
      "Originál, AI návrh a video zůstávají vždy rozlišitelné. Privátní podklady se nikdy nevydávají za veřejné výstupy.",
      "Transformační video se skládá lokálním rendererem ze zdrojové fotografie a přijaté vizualizace, ne generativním video API. Jen tak oba koncové snímky odpovídají skutečnosti.",
    ],
    outcome: [
      "makléř dokončí reálnou nabídku bez asistence",
      "kontrola nad fakty a fotografiemi zůstává na člověku",
      "AI šetří čas na přípravě podkladů, ne na odpovědnosti za obsah",
      "produkt jde rozšiřovat po vertikálních řezech bez přepisu jádra",
    ],
    capabilities: {
      title: "Co aplikace umí",
      lead: "Jeden průchod od nahraných fotografií po balíček, který jde vložit na inzertní portál.",
      items: [
        { title: "Podklady", text: "Z fotografií a poznámky předvyplní údaje o nemovitosti. Makléř je potvrdí, model o nich nerozhoduje." },
        { title: "Vizualizace", text: "Virtuální staging, rekonstrukce, fasáda a pozemek. Tři varianty z jednoho zadání, vybranou lze doladit." },
        { title: "Texty", text: "Text inzerátu, příspěvek na sítě i samostatný článek. Každý výstup zůstává upravitelný." },
        { title: "Video", text: "Video z vybraných fotografií a transformační video před a po ze schválené vizualizace." },
      ],
    },
    showcase: {
      title: "Jak to vypadá",
      items: [
        { image: "/work/pripravim-aplikace.webp", alt: "Hlavní obrazovka Připravím.cz s nástroji a rozpracovanými nemovitostmi", caption: "Hlavní obrazovka: nástroje s cenou v kreditech a rozpracované nemovitosti, každá se svým stavem." },
        { image: "/work/pripravim-vizualizace.webp", alt: "Detail vizualizace se třemi variantami a parametry zadání", caption: "Detail vizualizace: posuvník mezi originálem a návrhem, parametry zadání a tři varianty ke schválení." },
        { image: "/work/pripravim-pred-po.webp", alt: "Porovnání interiéru před virtuálním zařízením a po něm", caption: "Virtuální staging. Dispozice, okna ani proporce se nemění." },
        { image: "/work/pripravim-fasada.webp", alt: "Vizualizace fasády rodinného domu", caption: "Fasáda a exteriér. Vedle nich rekonstrukce interiéru a zahrada s pozemkem." },
      ],
    },
    faq: [
      {
        question: "Kolik stojí vývoj AI aplikace na míru?",
        answer: "Produkt tohohle rozsahu nevzniká jednou dodávkou. Má víc rolí, integrace, účtování a provozní nároky, takže spadá do nejvyšší kategorie od 40 tis. Kč a ve skutečnosti se stavěl po etapách několik měsíců. Co se dá nacenit hned, je první vymezená etapa: jedna cesta od vstupu k výstupu. Na ni potvrzuji pevnou cenu předem.",
      },
      {
        question: "Musíme mít vlastní model nebo trénovací data?",
        answer: "Ne. Aplikace používá existující modely přes API. Práce není v modelu, ale v tom, co se kolem něj postaví: kde končí návrh a začíná potvrzený fakt, jak se účtují placené operace a co se stane při chybě uprostřed generování.",
      },
      {
        question: "Dá se stejný přístup použít mimo reality?",
        answer: "Ano. Přenositelná není doména, ale způsob zapojení: jasná hranice mezi návrhem a potvrzeným faktem, deterministické účtování a stav, který uživatel v každém kroku vidí. Obor jen určuje, co se zpracovává.",
      },
      {
        question: "Můžeme začít menším rozsahem?",
        answer: "Ano, a obvykle to tak dává smysl. Tenhle produkt vznikal po etapách. První verze pokryla jednu cestu od podkladů k výstupu, další přidaly vizualizace, video a účtování.",
      },
    ],
    related: [
      "service-custom-web-app-development",
      "use-case-ai-internal-documents",
      "use-case-ai-intake-triage",
      "guide-when-ai-integration-makes-sense",
      "problem-ai-in-business-process",
      "references",
      "inquiry",
    ],
  }),
  caseStudy({
    translationKey: "case-study-real-estate-crm",
    locale: "cs",
    slug: "crm-pro-realitniho-maklere",
    // Czech-only on purpose: the target query is Czech and the English
    // informational layer is withdrawn from the index (src/content/indexation.ts).
    translationAvailability: "unavailable",
    showable: true,
    demoUrl: "https://crm.halatao.cz/",
    demoLabel: "Otevřít živou ukázku CRM",
    card: { title: "CRM pro obchodní proces", lead: "Kontakty, zakázky a každodenní práce v jednom systému." },
    title: "CRM na míru pro realitního makléře | Bc. Ondřej Halata",
    breadcrumbLabel: "Případovka: CRM na míru pro realitního makléře",
    description: "Případovka CRM na míru: klienti, nemovitosti, obchodní případy se stavy, automatické úkoly, dokumenty a finance v jednom systému místo tabulek.",
    primaryQuery: "crm na míru",
    heroTitle: "CRM na míru tam, kde hotový nástroj neseděl procesu",
    heroSubtitle: "Systém pro realitního makléře postavený kolem nemovitosti a obchodního případu, ne kolem obecné šablony kontaktů.",
    projectFacts: [
      { label: "Typ", value: "CRM na míru" },
      { label: "Vztah", value: "Vlastní produkt s veřejným demem" },
      { label: "Role", value: "Návrh, vývoj, provoz" },
      { label: "Technologie", value: "ASP.NET Core · SQL Server · React" },
    ],
    intro: [
      "Makléřská práce nestojí na kontaktech, ale na nemovitosti a obchodním případu, který se posouvá stavy a v každém z nich vyžaduje jiné úkoly, dokumenty a lhůty.",
      "Obecné CRM tuhle logiku nepokrývá a končí to ruční evidencí vedle systému. Cílem bylo držet nemovitost, klienta, případ, dokumenty i finance pohromadě.",
    ],
    situationLead: "Makléř vedl klienty, nemovitosti a rozjednané případy odděleně a stav zakázky si držel v hlavě. Dokumenty vznikaly ručně a opakovaně a chyběl souhrnný pohled na to, co se má řešit dnes.",
    situation: [],
    approachLead: "Tři rozhodnutí, na kterých systém stojí.",
    approach: [
      "Datový model kolem nemovitosti, klienta a obchodního případu. Ne tři oddělené seznamy, mezi kterými se skáče.",
      "Stavy případu zakládají úkoly automaticky. Co se má dít dál, neurčuje paměť makléře, ale stav zakázky.",
      "Dokumenty se generují ze šablon nad daty případu, takže nevznikají opisováním z jiného místa.",
    ],
    outcome: [
      "jedno místo pro nemovitosti, klienty i obchodní případy",
      "méně ruční práce při zakládání úkolů a dokumentů",
      "přehled o stavu rozpracované agendy",
      "systém, který jde rozšiřovat po etapách",
    ],
    capabilities: {
      title: "Co systém umí",
      lead: "Celá agenda makléře provázaná přes nemovitost a obchodní případ.",
      items: [
        { title: "Evidence", text: "Klienti a nemovitosti navázané na obchodní případ, ne tři oddělené seznamy." },
        { title: "Obchodní případ", text: "Stavy s historií posunů a úkoly, které se k nim zakládají automaticky." },
        { title: "Dokumenty a finance", text: "Dokumenty generované ze šablon nad daty případu, finanční záznamy u konkrétní zakázky." },
        { title: "Přehled", text: "Dashboard nad rozpracovanou agendou: co se řeší dnes a co čeká bez aktivity." },
      ],
    },
    showcase: {
      title: "Jak to vypadá",
      items: [
        { image: "/work/realio-crm.png", alt: "Realio CRM - přehled obchodních případů", caption: "Přehled agendy: co je rozpracované a v jakém stavu." },
        { image: "/work/realio-crm-jobs.png", alt: "Realio CRM - úkoly k obchodnímu případu", caption: "Úkoly navázané na stav případu, ne samostatný seznam vedle." },
      ],
    },
    faq: [
      {
        question: "Kolik stojí CRM na míru?",
        answer: "Odvíjí se od rozsahu prvního celku, ne od seznamu funkcí. Rozumný začátek bývá jeden proces, který systém pokryje celý, a teprve na něj se navazuje. Konkrétní cenu potvrzuji předem po upřesnění rozsahu.",
      },
      {
        question: "Kdy dává vlastní CRM smysl proti hotovému nástroji?",
        answer: "Ve chvíli, kdy proces firmy nejde do hotového nástroje vměstnat a lidé jeho omezení obcházejí ručně vedle systému. Pokud hotové řešení sedí, je levnější ho použít.",
      },
      {
        question: "Musí systém vzniknout celý najednou?",
        answer: "Ne. Tenhle systém vznikal po etapách. První verze pokryla evidenci a obchodní případ, další etapy přidaly dokumenty, finance, notifikace a reporty.",
      },
      {
        question: "Zůstane systém pod mojí kontrolou?",
        answer: "Ano. Zdrojový kód i provozní účty mohou zůstat u vás, takže systém lze později převzít, přesunout nebo rozvíjet s jiným dodavatelem.",
      },
    ],
    related: [
      "service-custom-web-app-development",
      "service-internal-tools-development",
      "use-case-internal-admin-system",
      "comparison-custom-vs-saas",
      "guide-how-to-estimate-a-custom-web-app",
      "references",
      "inquiry",
    ],
  }),
  caseStudy({
    translationKey: "case-study-existing-app-takeover",
    locale: "cs",
    slug: "prevzeti-existujici-aplikace",
    card: { title: "Převzetí běžící aplikace", lead: "Zmapovat rizika a navázat vývojem bez unáhleného přepisu." },
    title: "Převzetí existující aplikace | Bc. Ondřej Halata",
    breadcrumbLabel: "Případovka: převzetí existující aplikace a stabilizace dalšího vývoje",
    description: "Anonymizovaná případovka takeover projektu, kde bylo potřeba převzít existující aplikaci, zmapovat rizika a vrátit projektu další směr.",
    primaryQuery: "převzetí existující aplikace případovka",
    heroTitle: "Aplikace fungovala. Každá další změna ale byla riziko.",
    heroSubtitle: "Typický takeover scénář po změně dodavatele nebo po období bez technického vedení.",
    intro: [
      "Projekt běžel v produkci, ale tým se bál zásahu do důležitých částí. Release proces byl křehký a roadmapa se zpomalovala.",
      "Klient nepotřeboval heroický rewrite. Potřeboval pochopit, co je skutečné riziko a jak navázat další vývoj bez zbytečného chaosu.",
    ],
    situation: [
      "běžící aplikace bez silné dokumentace",
      "nejistota kolem nasazení a závislostí",
      "zpomalující roadmapa",
      "vysoká opatrnost při každé změně",
    ],
    approach: [
      "rychlá orientace v architektuře a release flow",
      "mapování kritických míst a priorit",
      "stabilizace vybraných oblastí před dalším rozvojem",
      "návrh postupného backlogu místo velkého přepisu",
    ],
    outcome: [
      "lepší rozhodování o rizicích",
      "rychlejší navázání dalšího vývoje",
      "menší tlak na rewrite",
      "jasnější odpovědnost a technický směr",
    ],
    faq: [
      { question: "Je takeover vždy delší auditní projekt?", answer: "Ne. Někdy stačí krátká, ale dobře vedená úvodní fáze, která rychle ukáže hlavní rizika a priority." },
      { question: "Musí se hned měnit celá architektura?", answer: "Většinou ne. U běžících aplikací bývá lepší řešit nejdřív kritická místa a schopnost bezpečně doručovat další změny." },
      { question: "Je takový projekt vhodný i pro interní tým klienta?", answer: "Ano. Takeover může probíhat společně s interním týmem a pomoct mu získat rychlejší kontrolu nad systémem." },
    ],
    related: ["service-existing-app-takeover", "problem-app-takeover", "problem-modernize-legacy-app", "guide-how-to-take-over-an-existing-app-safely", "guide-how-to-run-app-takeover-audit", "comparison-rewrite-vs-incremental-app-improvement", "inquiry"],
  }),
  caseStudy({
    translationKey: "case-study-internal-tool-for-operations",
    locale: "cs",
    slug: "interni-nastroj-pro-operativu",
    card: { title: "Interní nástroj pro operativu", lead: "Místo tabulek, e-mailů a ruční koordinace mezi lidmi." },
    title: "Interní nástroj pro operativu | Bc. Ondřej Halata",
    breadcrumbLabel: "Případovka: interní nástroj pro operativu místo tabulek a ruční koordinace",
    description: "Anonymizovaná případovka interního nástroje pro operativu, který nahradil roztříštěný proces mezi tabulkami, e-maily a ruční kontrolou.",
    primaryQuery: "interní nástroj pro operativu případovka",
    heroTitle: "Operativa rostla rychleji než nástroje, které ji držely pohromadě",
    heroSubtitle: "Typický scénář, kdy tabulky a ruční domluva přestanou stačit více lidem a více stavům procesu.",
    intro: [
      "Tým potřeboval lépe řídit opakovanou administrativní agendu a mít jasný přehled o tom, kdo co řeší a v jakém stavu se případ nachází.",
      "Cílem nebylo postavit obrovský systém, ale vytvořit první funkční verzi, která odlehčí nejslabšímu místu provozu.",
    ],
    situation: [
      "stav práce rozptýlený v několika nástrojích",
      "ruční přepisování a kontroly",
      "nejasná odpovědnost mezi rolemi",
      "slabý reporting nad operativou",
    ],
    approach: [
      "pojmenování klíčového workflow",
      "návrh rolí, stavů a hlavních obrazovek",
      "dodání první užitečné etapy místo velkého scope",
      "příprava systému na další automatizaci",
    ],
    outcome: [
      "rychlejší práce týmu",
      "nižší chybovost",
      "lepší dohled nad stavem případu",
      "silnější základ pro reporting a další moduly",
    ],
    faq: [
      { question: "Musí interní nástroj vznikat celý najednou?", answer: "Nemusí. U těchto projektů bývá silnější menší první etapa s reálným provozním přínosem." },
      { question: "Lze navázat na stávající data a procesy?", answer: "Ano. Právě návaznost na reálný provoz bývá pro úspěch důležitější než samotná technologie." },
      { question: "Dá se z takového projektu postupně udělat širší interní systém?", answer: "Ano. Pokud je první verze navržená rozumně, může se stát základem pro další rozvoj." },
    ],
    related: ["service-internal-tools-development", "problem-internal-tool", "problem-replace-spreadsheets-in-process", "use-case-internal-admin-system", "use-case-service-team-ops-system", "guide-how-to-scope-a-custom-web-application", "inquiry"],
  }),
  caseStudy({
    translationKey: "case-study-multi-system-integration",
    locale: "cs",
    slug: "integrace-nekolika-systemu",
    card: { title: "Integrace několika systémů", lead: "Data mezi nástroji bez opakovaného ručního přepisování." },
    title: "Integrace několika systémů | Bc. Ondřej Halata",
    breadcrumbLabel: "Případovka: integrace několika systémů a omezení ruční práce",
    description: "Anonymizovaná případovka integračního projektu, kde bylo potřeba zlepšit tok dat mezi více systémy a snížit ruční koordinaci.",
    primaryQuery: "integrace několika systémů případovka",
    heroTitle: "Data procházela lidmi, protože systémy spolu mluvily jen částečně",
    heroSubtitle: "Typický scénář, kdy firma ztrácí čas na přepisování, kontrolu stavu a ruční skládání informací z více míst.",
    intro: [
      "Projekt začínal jako problém s integrací, ale rychle se ukázalo, že část problému je i v procesu a v tom, kde vznikají výjimky.",
      "Řešení proto muselo spojit technické napojení systémů s praktičtějším řízením workflow a kontrolních kroků.",
    ],
    situation: [
      "několik systémů s nejasným tokem dat",
      "ruční přenos informací mezi lidmi",
      "časté kontroly stavu",
      "reporting závislý na manuálním sběru dat",
    ],
    approach: [
      "mapování zdrojových systémů a výjimek",
      "určení prioritních integračních bodů",
      "postupná realizace s kontrolou dopadu",
      "doplnění podpůrného workflow tam, kde samotná integrace nestačila",
    ],
    outcome: [
      "méně ruční práce",
      "lepší návaznost dat",
      "menší provozní zpoždění",
      "silnější podklad pro další automatizaci",
    ],
    faq: [
      { question: "Stačí na podobný projekt jen technická integrace?", answer: "Ne vždy. Často je potřeba upravit i workflow a způsob práce s výjimkami." },
      { question: "Dá se podobný projekt dělat po částech?", answer: "Ano. U integračních projektů bývá etapové řešení nejpraktičtější." },
      { question: "Má smysl nejdřív audit?", answer: "Ano. Bez pochopení toku dat a dopadu chyb je snadné automatizovat špatné místo." },
    ],
    related: ["service-automations-and-integrations", "problem-system-integrations", "use-case-workflow-automation-tools", "tool-api-integration-checklist", "inquiry"],
  }),
  caseStudy({
    translationKey: "case-study-existing-app-takeover",
    locale: "en",
    slug: "existing-app-takeover",
    title: "Existing app takeover case study | Bc. Ondřej Halata",
    breadcrumbLabel: "Case study: existing app takeover and delivery stabilisation",
    description: "An anonymised case-study scenario showing how an existing app takeover can reduce delivery risk and restore a practical roadmap.",
    primaryQuery: "existing app takeover case study",
    heroTitle: "The product was live, but every change felt risky",
    heroSubtitle: "A representative takeover situation after a vendor change or a period without strong technical ownership.",
    intro: [
      "The application was in production, but the team had limited confidence in touching important parts of it. Release flow was fragile and roadmap progress was slowing down.",
      "The buyer did not need a dramatic rewrite. The buyer needed clarity on real risk and a safer way to continue.",
    ],
    situation: [
      "live product with weak documentation",
      "uncertain deployment and dependency picture",
      "roadmap slowed by technical fear",
      "too much caution around routine changes",
    ],
    approach: [
      "fast orientation in architecture and release flow",
      "mapping critical areas and priorities",
      "stabilising selected parts before broader work",
      "creating an incremental improvement backlog",
    ],
    outcome: [
      "clearer risk picture",
      "faster continuation of development",
      "less rewrite pressure",
      "stronger technical direction",
    ],
    faq: [
      { question: "Does app takeover always require a long audit phase?", answer: "No. A focused first phase can often surface the main risks and priorities quickly." },
      { question: "Do you need to redesign the whole architecture immediately?", answer: "Usually not. For running apps, it is often better to secure the risky parts and improve delivery confidence first." },
      { question: "Can this work alongside the client’s internal team?", answer: "Yes. That is often the best way to rebuild control over the system quickly." },
    ],
    related: ["service-existing-app-takeover", "problem-app-takeover", "problem-modernize-legacy-app", "guide-how-to-take-over-an-existing-app-safely", "guide-how-to-run-app-takeover-audit", "comparison-rewrite-vs-incremental-app-improvement", "inquiry"],
  }),
  caseStudy({
    translationKey: "case-study-internal-tool-for-operations",
    locale: "en",
    slug: "internal-tool-for-operations",
    title: "Internal tool for operations case study | Bc. Ondřej Halata",
    breadcrumbLabel: "Case study: an internal operations tool replacing spreadsheets and coordination overhead",
    description: "An anonymised case-study scenario showing how an internal tool can replace fragmented operational workflows and improve visibility.",
    primaryQuery: "internal tool for operations case study",
    heroTitle: "Operations were growing faster than the tooling around them",
    heroSubtitle: "A common scenario where spreadsheets and manual coordination stop scaling across several users and case states.",
    intro: [
      "The team needed a better way to handle repeated operational work and keep a reliable view of who was doing what and what state each item was in.",
      "The goal was not a massive system from day one. It was a first useful release that improved the weakest part of the workflow.",
    ],
    situation: [
      "state scattered across several tools",
      "manual checks and data copying",
      "unclear ownership between roles",
      "limited operational reporting",
    ],
    approach: [
      "identify the core workflow",
      "design roles, states, and key screens",
      "deliver a useful first phase rather than a giant scope",
      "prepare the system for future automation",
    ],
    outcome: [
      "faster team operation",
      "lower error rate",
      "better traceability of work",
      "stronger base for reporting and next modules",
    ],
    faq: [
      { question: "Does an internal tool need to be delivered all at once?", answer: "No. These projects usually benefit from a smaller first phase with clear operational value." },
      { question: "Can it build on existing data and processes?", answer: "Yes. Alignment with real operations matters more than technology fashion." },
      { question: "Can this grow into a broader internal system over time?", answer: "Yes. With a sound first version, the tool can become the base for wider process support." },
    ],
    related: ["service-internal-tools-development", "problem-internal-tool", "problem-replace-spreadsheets-in-process", "use-case-internal-admin-system", "use-case-service-team-ops-system", "guide-how-to-scope-a-custom-web-application", "inquiry"],
  }),
  caseStudy({
    translationKey: "case-study-multi-system-integration",
    locale: "en",
    slug: "multi-system-integration",
    title: "Multi-system integration case study | Bc. Ondřej Halata",
    breadcrumbLabel: "Case study: connecting several systems and reducing manual coordination",
    description: "An anonymised case-study scenario showing how a multi-system integration project can reduce manual work and improve data flow across business operations.",
    primaryQuery: "multi-system integration case study",
    heroTitle: "Data was travelling through people because systems only talked halfway",
    heroSubtitle: "A representative scenario where the company was losing time to re-entry, manual checks, and fragmented information across several systems.",
    intro: [
      "The project started as an integration issue, but it quickly became clear that part of the problem was also process design and how exceptions were handled.",
      "The solution therefore needed both technical integration work and more usable process control around it.",
    ],
    situation: [
      "several systems with weak data continuity",
      "manual transfer of information",
      "frequent status checks",
      "reporting dependent on manual data gathering",
    ],
    approach: [
      "map source systems and exception paths",
      "prioritise the most valuable integration points",
      "deliver in stages with visible impact",
      "add supporting workflow where pure integration was not enough",
    ],
    outcome: [
      "less manual work",
      "better data continuity",
      "fewer operational delays",
      "stronger basis for future automation",
    ],
    faq: [
      { question: "Is technical integration alone enough for this type of project?", answer: "Not always. Many projects also need workflow changes and better handling of exceptions." },
      { question: "Can this be delivered in stages?", answer: "Yes. That is often the most practical way to reduce risk and prove value early." },
      { question: "Does it make sense to start with a diagnostic phase?", answer: "Yes. Without understanding the data flow and failure impact, it is easy to automate the wrong thing." },
    ],
    related: ["service-automations-and-integrations", "guide-how-to-run-automation-discovery", "problem-system-integrations", "use-case-workflow-automation-tools", "tool-api-integration-checklist", "inquiry"],
  }),
];
