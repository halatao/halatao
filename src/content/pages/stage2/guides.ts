// Generated content: guides for commercial evaluation. Safe to edit manually.

import { buildInquiryHref, definePage } from "@/content/builders";
import type { ContentPage, FAQItem, Locale, LinkRecord } from "@/content/types";

type GuideSeed = {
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
  steps: string[];
  mistakes: string[];
  outcome: string[];
  faq: FAQItem[];
  related: string[];
  translationAvailability?: ContentPage["translationAvailability"];
  priorityLinks?: LinkRecord[];
};

function guide(seed: GuideSeed): ContentPage {
  const isCs = seed.locale === "cs";

  return definePage({
    translationKey: seed.translationKey,
    stage: 2,
    locale: seed.locale,
    pageType: "guide",
    slug: seed.slug,
    segments: [isCs ? "pruvodce" : "guides", seed.slug],
    title: seed.title,
    breadcrumbLabel: seed.breadcrumbLabel,
    description: seed.description,
    primaryQuery: seed.primaryQuery,
    intent: "research",
    hero: {
      eyebrow: isCs ? "Průvodce" : "Guide",
      title: seed.heroTitle,
      subtitle: seed.heroSubtitle,
      primaryCta: {
        label: isCs ? "Probrat zadání" : "Describe situation",
        href: buildInquiryHref(seed.locale),
      },
    },
    intro: seed.intro,
    sections: [
      {
        title: isCs ? "Doporučený postup" : "Recommended approach",
        body: [
          isCs
            ? "Dobrý výstup nevzniká z nekonečně dlouhé specifikace. Vzniká z rozumného rámce, který jde ověřit v první etapě projektu."
            : "A good outcome rarely starts with an endless specification. It starts with a practical frame that can be tested in the first delivery phase.",
        ],
        bullets: seed.steps,
      },
      {
        title: isCs ? "Časté chyby" : "Common mistakes",
        body: [
          isCs
            ? "Největší problém obvykle není málo textu v zadání, ale špatné priority a nejasný cíl první etapy."
            : "The biggest problem is usually not a lack of specification text. It is weak prioritisation and an unclear goal for the first phase.",
        ],
        bullets: seed.mistakes,
      },
      {
        title: isCs ? "Co by měl být výsledek" : "What the outcome should be",
        body: [
          isCs
            ? "Průvodce má pomoct udělat lepší projektové rozhodnutí, ne přidat další dokument bez dopadu."
            : "The guide should help you make a better project decision, not add another document with no delivery impact.",
        ],
        bullets: seed.outcome,
      },
    ],
    faq: seed.faq,
    related: seed.related,
    priorityLinks: seed.priorityLinks,
    fit: {
      for: seed.outcome,
      notFor: isCs ? ["obecné kariérní rady"] : ["generic career advice"],
    },
    seo: { title: seed.title, description: seed.description },
    schema: { includeFaq: true },
    indexable: true,
    ...(seed.translationAvailability ? { translationAvailability: seed.translationAvailability } : {}),
  });
}

export const guidePages: ContentPage[] = [
  guide({
    translationKey: "guide-how-much-does-a-company-website-cost",
    locale: "cs",
    // Czech-only: the target query is Czech and the English informational layer
    // is withdrawn from the index (src/content/indexation.ts).
    translationAvailability: "unavailable",
    slug: "kolik-stoji-firemni-web",
    title: "Kolik stojí firemní web a co cenu určuje | Halatao",
    breadcrumbLabel: "Kolik stojí firemní web a co cenu určuje",
    description: "Z čeho se skládá cena firemního webu, proč se nabídky liší řádově a jak poznat, co v ceně opravdu je. Včetně orientačních cen podle rozsahu.",
    primaryQuery: "tvorba webových stránek cena",
    heroTitle: "Proč se nabídky na web liší od pár tisíc po statisíce",
    heroSubtitle: "Cena webu není daná počtem stránek. Určuje ji rozsah obsahu, funkce navíc a to, kdo web po spuštění spravuje.",
    intro: [
      "Když si necháte nacenit firemní web, dostanete nabídky, které se liší i desetinásobně. Nejde o nafouknuté marže, ale o to, že každá nabídka počítá s jiným rozsahem a jinou mírou toho, co si po spuštění zvládnete sami.",
      "Tenhle průvodce popisuje, z čeho se cena skládá, a přidává orientační rozpětí, ve kterých weby dodávám.",
    ],
    steps: [
      "Určete cíl webu: má vysvětlit nabídku, přivést poptávku, nebo zastoupit katalog produktů.",
      "Spočítejte stránky s vlastním obsahem, ne šablonové varianty jedné stránky.",
      "Vyjasněte, které části budete chtít měnit sami a které mohou zůstat pevné.",
      "Zvlášť pojmenujte funkce navíc: kalkulaci, filtrování, napojení na e-mail, CRM nebo jiný systém.",
      "Zjistěte, kdo dodá texty a fotografie, protože to bývá největší skrytá položka.",
      "Nechte si potvrdit pevnou cenu na konkrétní rozsah, ne odhad hodinové sazby bez stropu.",
    ],
    mistakes: [
      "porovnávání nabídek jen podle koncové částky bez rozsahu",
      "odkládání obsahu na poslední chvíli, což protáhne celý projekt",
      "objednání katalogu, když stačí přehledná stránka služby",
      "opomenutí provozu: domény, hostingu a dalších úprav po spuštění",
      "výběr platformy, ze které se web později těžko stěhuje",
    ],
    outcome: [
      "jednostránkový web od 6 900 Kč pro jednu službu, menší firmu nebo kampaň",
      "vícestránkový firemní web od 10 900 Kč se samostatnými stránkami obsahu",
      "katalog nebo web s vlastními funkcemi od 14 900 Kč",
      "pevná cena potvrzená na konkrétní rozsah před zahájením",
    ],
    faq: [
      {
        question: "Proč je jeden web za 7 tisíc a jiný za 70 tisíc?",
        answer: "Rozdíl je v rozsahu obsahu, vlastních funkcích a v tom, kolik návrhové práce web dostane. Jednostránková prezentace jedné služby a katalog s kategoriemi, filtrováním a napojením na firemní systém jsou dvě různé věci.",
      },
      {
        question: "Platí se něco dál po spuštění?",
        answer: "Doména a provoz ano, ale u menších webů jde o nízké nebo nulové infrastrukturní náklady. Žádné povinné měsíční licence za platformu neúčtuji.",
      },
      {
        question: "Je levnější WordPress?",
        answer: "Na začátku často ano, ale platíte za to průběžnými aktualizacemi pluginů a rizikem, že se navzájem rozbijí. Weby stavím jako samostatnou aplikaci, kterou lze předat i přesunout jinam.",
      },
      {
        question: "Co když nemám hotové texty?",
        answer: "To je běžné. Strukturu a pořadí informací navrhnu a doladíme je společně. Počítejte ale s tím, že obsah bývá nejčastější důvod, proč se projekt protáhne.",
      },
    ],
    related: [
      "service-company-websites",
      "hub-services",
      "references",
      "guide-how-to-estimate-a-custom-web-app",
      "comparison-custom-vs-saas",
      "inquiry",
    ],
    priorityLinks: [
      { label: "Prohlédnout službu tvorby firemních webů", href: "/cs/sluzby/tvorba-webovych-stranek/" },
      { label: "Podívat se na hotové weby", href: "/cs/reference/" },
      { label: "Nechat si nacenit konkrétní web", href: "/cs/kontakt/" },
    ],
  }),
  guide({
    translationKey: "guide-how-to-scope-a-custom-web-application",
    locale: "cs",
    slug: "jak-zadat-vyvoj-webove-aplikace",
    title: "Jak zadat vývoj webové aplikace | Bc. Ondřej Halata",
    breadcrumbLabel: "Jak zadat vývoj webové aplikace, aby projekt dával smysl",
    description: "Praktický průvodce, jak zadat vývoj webové aplikace na míru bez zbytečného chaosu, přestřeleného scope a nejasných očekávání.",
    primaryQuery: "jak zadat vývoj webové aplikace",
    heroTitle: "Dobré zadání není román. Je to jasný rámec pro první etapu.",
    heroSubtitle: "Smyslem není popsat každé tlačítko, ale ujasnit problém, cíl, role, omezení a prioritu první verze.",
    intro: [
      "Mnoho firem odkládá start projektu, protože nemají perfektní specifikaci. Ve skutečnosti je důležitější dobrý rámec než nekonečný dokument.",
      "Krátká odpověď je, že pro dobré zadání nepotřebujete román. Potřebujete jasně popsat problém, cílový výsledek, role a hranice první etapy.",
      "Když je jasný problém, cílový výsledek a hranice první etapy, lze projekt rozumně odstartovat a průběžně zpřesňovat bez ztráty kontroly.",
      "Nejčastější chyba je snaha nadiktovat všechny detaily předem bez vazby na skutečnou prioritu a provozní realitu.",
    ],
    steps: [
      "pojmenovat problém a očekávaný přínos",
      "popsat hlavní role a workflow",
      "určit, co musí řešit první verze",
      "vyjasnit technická a provozní omezení",
    ],
    mistakes: [
      "míchání nice-to-have funkcí do MVP",
      "chybějící owner na straně klienta",
      "zadání bez definice úspěchu",
      "řešení obrazovek dřív než procesu",
    ],
    outcome: [
      "realističtější scope první etapy",
      "lepší odhad času a rizik",
      "rychlejší start bez zbytečného chaosu",
      "menší riziko, že projekt řeší vedlejší věci místo jádra problému",
    ],
    faq: [
      { question: "Musíme mít wireframy?", answer: "Ne vždy. Pro start bývá důležitější proces, role a očekávaný výsledek než detailní grafické návrhy." },
      { question: "Kolik detailu je akorát?", answer: "Tolik, aby šlo navrhnout první etapu a pojmenovat rizika. Ne tolik, aby se příprava stala sama projektem." },
      { question: "Má smysl nejdřív workshop?", answer: "Často ano, zejména pokud je potřeba sladit více rolí, proces nebo očekávání uvnitř firmy." },
    ],
    related: ["service-custom-web-app-development", "comparison-custom-vs-saas", "tool-web-app-project-brief-template", "inquiry"],
  }),
  guide({
    translationKey: "guide-how-to-take-over-an-existing-app-safely",
    locale: "cs",
    slug: "jak-prevzit-existujici-aplikaci-bez-rizika",
    title: "Jak převzít existující aplikaci bez rizika | Bc. Ondřej Halata",
    breadcrumbLabel: "Jak převzít existující aplikaci bez zbytečného rizika",
    description: "Praktický průvodce pro firmy, které přebírají existující webovou aplikaci po dodavateli, odcházejícím vývojáři nebo nejasném interním období.",
    primaryQuery: "jak převzít existující aplikaci bez rizika",
    heroTitle: "Takeover bez auditu je sázka naslepo",
    heroSubtitle: "Důležité je vědět, co běží, kde jsou rizika, jak funguje release a co si projekt může dovolit změnit jako první.",
    intro: [
      "Převzetí aplikace není jen předání repozitáře. Jde o přístup k prostředí, znalost release procesu, rizik a důležitých částí produktu.",
      "Krátká odpověď je, že bezpečný takeover začíná auditem, checklistem přístupů a ochranou kritických workflow, ne prvním velkým zásahem do kódu.",
      "Když se takeover uspěchá, firma snadno podcení skryté závislosti a dostane se do horší situace než před změnou dodavatele.",
      "Dobrá takeover fáze vrací projektu přehled a umožní rozhodnout, co řešit hned a co až později.",
    ],
    steps: [
      "získat přístupy a mapu prostředí",
      "zjistit kritické scénáře a rizika",
      "ověřit release a monitoring",
      "prioritizovat stabilizaci před většími změnami",
    ],
    mistakes: [
      "rewrite jako první reflex",
      "převzetí bez ověření deploymentu",
      "ignorování provozních rolí a lidí, kteří systém používají",
      "neexistující plán první etapy po takeoveru",
    ],
    outcome: [
      "bezpečnější navázání vývoje",
      "menší rozhodovací nejistota",
      "realističtější backlog",
      "silnější kontrola nad provozem aplikace",
    ],
    faq: [
      { question: "Je dokumentace nutná?", answer: "Pomáhá, ale není podmínkou. Důležité je přistupovat takeoveru strukturovaně a nespoléhat se jen na ústní předání." },
      { question: "Má smysl řešit testy hned?", answer: "Ano, ale podle priority. Nejprve je potřeba chránit nejrizikovější části systému a release flow." },
      { question: "Lze takeover udělat i za běhu produkce?", answer: "Ano. To je běžný stav a právě proto je důležité držet první kroky pod kontrolou." },
    ],
    related: ["service-existing-app-takeover", "guide-how-to-run-app-takeover-audit", "guide-how-to-price-an-app-takeover", "tool-app-takeover-checklist", "tool-release-stabilization-checklist", "inquiry"],
  }),
  guide({
    translationKey: "guide-when-custom-development-makes-sense",
    locale: "cs",
    slug: "kdy-dava-smysl-vyvoj-na-miru",
    title: "Kdy dává smysl vývoj na míru | Bc. Ondřej Halata",
    breadcrumbLabel: "Kdy dává smysl vývoj na míru a kdy ne",
    description: "Praktický průvodce, kdy se firmě vyplatí vlastní vývoj webové aplikace a kdy je lepší hotový nástroj nebo menší úpravy stávajícího řešení.",
    primaryQuery: "kdy dává smysl vývoj na míru",
    heroTitle: "Vývoj na míru není prestižní volba. Má být rozumná.",
    heroSubtitle: "Smysl dává tam, kde software řeší důležitý proces a hotový nástroj by znamenal dlouhodobě dražší kompromisy.",
    intro: [
      "Vlastní vývoj není správná odpověď na každou potřebu. Pokud proces není specifický a standardní nástroj funguje dobře, custom řešení může být zbytečně drahé.",
      "Naopak tam, kde se opakují workflow výjimky, integrace, role a ruční obcházení limitů, bývá vývoj na míru ekonomicky i provozně silnější volba.",
    ],
    steps: [
      "zvážit specifika procesu a výjimek",
      "spočítat cenu obcházení omezení",
      "zohlednit potřebu integrací a vlastních rolí",
      "zjistit, kdo bude systém dlouhodobě vlastnit",
    ],
    mistakes: [
      "porovnávání jen podle startovní ceny",
      "ignorování nákladu ruční práce",
      "podcenění vendor lock-inu",
      "custom vývoj bez jasného cíle první verze",
    ],
    outcome: [
      "lepší rozhodnutí mezi SaaS a custom řešením",
      "nižší riziko přestřeleného scope",
      "jasnější business case",
      "lepší očekávání od první etapy",
    ],
    faq: [
      { question: "Je vývoj na míru vhodný i pro menší firmu?", answer: "Ano, pokud řeší opakovaný důležitý proces a hotové nástroje vytvářejí drahé kompromisy." },
      { question: "Může být první krok jen menší prototyp nebo MVP?", answer: "Ano. To je často nejrozumnější způsob, jak ověřit prioritu bez zbytečného přestřelení projektu." },
      { question: "Lze kombinovat hotový nástroj a vývoj na míru?", answer: "Ano. V praxi to bývá velmi rozumná kombinace." },
    ],
    related: ["comparison-custom-vs-saas", "service-custom-web-app-development", "use-case-client-portal", "contract-support"],
  }),
  guide({
    translationKey: "guide-how-to-scope-a-custom-web-application",
    locale: "en",
    slug: "how-to-scope-a-custom-web-application",
    title: "How to scope a custom web application | Bc. Ondřej Halata",
    breadcrumbLabel: "How to scope a custom web application without creating chaos",
    description: "A practical guide to scoping a custom web application without overloading the first phase or starting with vague expectations.",
    primaryQuery: "how to scope a custom web application",
    heroTitle: "A good project brief is not a novel",
    heroSubtitle: "The goal is not to describe every button. The goal is to define the problem, outcome, roles, constraints, and first delivery phase clearly enough to move.",
    intro: [
      "Many teams delay a project because they do not have a perfect specification. In practice, a solid frame matters more than a huge document.",
      "If the problem, desired outcome, and first-phase boundary are clear, the project can start with much less risk and much more useful feedback.",
    ],
    steps: [
      "define the business problem and expected value",
      "describe the main roles and workflow",
      "decide what the first release must solve",
      "clarify technical and operational constraints",
    ],
    mistakes: [
      "mixing nice-to-have ideas into the first phase",
      "no owner on the client side",
      "scope with no success definition",
      "thinking about screens before the process",
    ],
    outcome: [
      "more realistic first-phase scope",
      "better early estimates",
      "faster start with less confusion",
      "lower risk of solving secondary problems first",
    ],
    faq: [
      { question: "Do we need wireframes first?", answer: "Not always. Process, roles, and desired outcome usually matter more at the start than detailed visuals." },
      { question: "How much detail is enough?", answer: "Enough to shape the first phase and identify risk. Not so much that planning becomes a project in itself." },
      { question: "Is a workshop useful before implementation?", answer: "Often yes, especially when several roles or teams need alignment on the workflow and priorities." },
    ],
    related: ["service-custom-web-app-development", "comparison-custom-vs-saas", "tool-web-app-project-brief-template", "inquiry"],
  }),
  guide({
    translationKey: "guide-how-to-take-over-an-existing-app-safely",
    locale: "en",
    slug: "how-to-take-over-an-existing-app-safely",
    title: "How to take over an existing app safely | Bc. Ondřej Halata",
    breadcrumbLabel: "How to take over an existing app safely",
    description: "A practical guide for companies taking over an existing web application after a supplier change, team transition, or unclear technical period.",
    primaryQuery: "how to take over an existing app safely",
    heroTitle: "Taking over an app without discovery is a blind bet",
    heroSubtitle: "The important thing is understanding what runs, where the risks are, how release works, and what the first safe change should be.",
    intro: [
      "Taking over an app is more than getting the repository. It involves access to environments, release flow, operational knowledge, and the hidden assumptions around the product.",
      "When takeover is rushed, companies underestimate dependencies and end up with more risk than before the supplier change.",
    ],
    steps: [
      "secure access and environment visibility",
      "identify critical scenarios and risks",
      "verify release flow and monitoring",
      "prioritise stabilisation before bigger changes",
    ],
    mistakes: [
      "defaulting to rewrite immediately",
      "takeover without deployment validation",
      "ignoring the people who operate the system",
      "no first-phase plan after the handover",
    ],
    outcome: [
      "safer continuation of development",
      "lower decision uncertainty",
      "a more realistic backlog",
      "stronger operational control",
    ],
    faq: [
      { question: "Is documentation required?", answer: "It helps, but it is not mandatory. The important part is a structured takeover approach rather than hoping knowledge transfer will fill the gaps." },
      { question: "Should tests be addressed immediately?", answer: "Yes, in priority order. The first goal is to protect the riskiest areas and improve release confidence." },
      { question: "Can takeover happen while production stays live?", answer: "Yes. That is the normal situation and one reason the first phase needs discipline." },
    ],
    related: ["service-existing-app-takeover", "guide-how-to-run-app-takeover-audit", "comparison-rewrite-vs-incremental-app-improvement", "tool-app-takeover-checklist", "tool-release-stabilization-checklist", "case-study-existing-app-takeover"],
  }),
  guide({
    translationKey: "guide-when-custom-development-makes-sense",
    locale: "en",
    slug: "when-custom-development-makes-sense",
    title: "When custom development makes sense | Bc. Ondřej Halata",
    breadcrumbLabel: "When custom development makes sense and when it does not",
    description: "A practical guide to deciding when custom software is worth the investment and when an existing tool or lighter approach is the better choice.",
    primaryQuery: "when custom development makes sense",
    heroTitle: "Custom development should be justified, not romanticised",
    heroSubtitle: "It makes sense when software supports an important process and off-the-shelf tools would create more expensive long-term compromise.",
    intro: [
      "Custom software is not the right answer to every problem. If the process is standard and an existing tool fits well, building from scratch may be unnecessary.",
      "But when the workflow is specialised, integration-heavy, or trapped in manual workarounds, custom development is often the stronger business decision.",
    ],
    steps: [
      "measure how specialised the process really is",
      "count the cost of workarounds",
      "include integration and role complexity",
      "consider long-term ownership of the system",
    ],
    mistakes: [
      "comparing options only by startup cost",
      "ignoring the cost of manual work",
      "underestimating lock-in",
      "starting custom work with no first-phase focus",
    ],
    outcome: [
      "better SaaS vs custom decisions",
      "lower risk of overscoping",
      "clearer business case",
      "better expectations for the first phase",
    ],
    faq: [
      { question: "Can custom development make sense for a smaller company too?", answer: "Yes, if it supports a repeated high-value process and standard tools force costly workarounds." },
      { question: "Can the first step be a small MVP?", answer: "Yes. That is often the most sensible way to validate priorities without overshooting the investment." },
      { question: "Can companies combine standard tools and custom software?", answer: "Yes. In practice that is often the strongest model." },
    ],
    related: ["comparison-custom-vs-saas", "service-custom-web-app-development", "use-case-client-portal", "contract-support"],
  }),
];
