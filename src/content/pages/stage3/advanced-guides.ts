// Generated content: advanced guides for stage 3. Safe to edit manually.

import { buildInquiryHref, definePage } from "@/content/builders";
import type { ContentPage, FAQItem, Locale, LinkRecord } from "@/content/types";

type AdvancedGuideSeed = {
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
  sections: { title: string; body: string[]; bullets?: string[] }[];
  faq: FAQItem[];
  fitFor: string[];
  related: string[];
  priorityLinks?: LinkRecord[];
};

function advancedGuide(seed: AdvancedGuideSeed): ContentPage {
  const isCs = seed.locale === "cs";
  return definePage({
    translationKey: seed.translationKey,
    stage: 3,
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
      eyebrow: isCs ? "Pokročilý průvodce" : "Advanced guide",
      title: seed.heroTitle,
      subtitle: seed.heroSubtitle,
      primaryCta: { label: isCs ? "Probrat podobný projekt" : "Discuss a similar project", href: buildInquiryHref(seed.locale) },
    },
    intro: seed.intro,
    sections: seed.sections,
    faq: seed.faq,
    related: seed.related,
    priorityLinks: seed.priorityLinks,
    fit: { for: seed.fitFor, notFor: isCs ? ["obecné neprojektové čtení"] : ["generic reading with no connection to a real project"] },
    seo: { title: seed.title, description: seed.description },
    schema: { includeFaq: true },
    indexable: true,
  });
}

export const advancedGuidePages: ContentPage[] = [
  advancedGuide({
    translationKey: "guide-how-to-run-app-takeover-audit",
    locale: "cs",
    slug: "jak-pripravit-takeover-audit-aplikace",
    title: "Jak připravit takeover audit aplikace | Bc. Ondřej Halata",
    breadcrumbLabel: "Jak připravit takeover audit aplikace před převzetím cizího systému",
    description: "Praktický průvodce takeover auditem aplikace: co zjistit před převzetím, jak pojmenovat rizika a jak připravit první realistický další krok.",
    primaryQuery: "takeover audit aplikace",
    heroTitle: "Před převzetím aplikace potřebujete víc než jen přístup do repozitáře",
    heroSubtitle: "Dobře připravený takeover audit pomáhá oddělit technická rizika, provozní závislosti a priority první etapy od dojmu, že se situace vyřeší sama po handoveru.",
    intro: [
      "Převzetí cizí aplikace není jen otázka kódu. Důležité je zjistit, jak systém opravdu běží, kde jsou provozní závislosti, jak vypadá release a co se stane, když se udělá špatný první zásah.",
      "Takeover audit proto neslouží k vytvoření tlusté dokumentace. Jeho smyslem je rychle získat přehled o rizicích, slabých místech a o tom, co má být první důvěryhodný další krok.",
    ],
    sections: [
      { title: "Co si audit musí vyjasnit", body: ["Nejdřív je potřeba zmapovat nejen aplikaci samotnou, ale i prostředí, release cestu, přístupy, data, integrace a znalost lidí, na kterých dnes systém stojí."], bullets: ["přístupy do repozitářů, hostingu a třetích stran", "kritické workflow a provozní rizika", "release proces, monitoring a rollback možnosti", "stav dokumentace, znalostí a ownershipu"] },
      { title: "Jak oddělit fakta od odhadu", body: ["U takeoveru bývá hodně tvrzení založených na dojmu. Praktický audit potřebuje rozlišit, co je potvrzené, co je hypotéza a co je zatím skryté riziko vyžadující další ověření."] },
      { title: "Na co navázat po auditu", body: ["Cílem není audit pro audit. Výstupem má být prioritizace: co řešit kvůli stabilitě hned, co kvůli rychlosti delivery a co zatím nechat být."] },
      { title: "Čemu se vyhnout", body: ["Nejslabší varianta je přeskočit audit a rovnou slibovat fixy, přepis nebo rychlý takeover bez pochopení provozu, release rizik a skrytých závislostí."] },
    ],
    faq: [
      { question: "Je takeover audit potřeba i když máme přístup do kódu?", answer: "Ano. Přístup do kódu sám o sobě neříká nic o release riziku, provozních závislostech ani o tom, jak systém opravdu používají lidé." },
      { question: "Jak detailní má audit být?", answer: "Tak detailní, aby z něj šlo udělat první spolehlivé rozhodnutí o převzetí, stabilizaci a prioritách další etapy. Ne nutně tak detailní, aby popsal každou část systému." },
      { question: "Může audit skončit doporučením postupného rozvoje místo rewritu?", answer: "Ano. U mnoha aplikací je to právě nejcennější závěr, protože oddělí skutečný problém od frustrace z cizího kódu." },
    ],
    fitFor: [
      "firmy připravující převzetí aplikace od dodavatele nebo interního týmu",
      "týmy bez spolehlivého přehledu o provozu, release procesu a přístupech",
      "zadavatelé, kteří potřebují pojmenovat rizika a první priority stabilizace",
    ],
    related: ["service-existing-app-takeover", "guide-how-to-take-over-an-existing-app-safely", "tool-app-takeover-checklist", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-decide-app-needs-rewrite",
    locale: "cs",
    slug: "jak-poznat-ze-aplikace-opravdu-potrebuje-rewrite",
    title: "Potřebuje aplikace rewrite? | Bc. Ondřej Halata",
    breadcrumbLabel: "Jak poznat, že aplikace opravdu potřebuje rewrite a ne jen postupný rozvoj",
    description: "Praktický průvodce pro firmy, které zvažují rewrite aplikace a chtějí odlišit skutečné technické důvody od frustrace z pomalého delivery.",
    primaryQuery: "kdy aplikace potřebuje rewrite",
    heroTitle: "Rewrite má být důsledek jasných důvodů, ne úleva z frustrace",
    heroSubtitle: "Když se aplikace špatně mění, láká čistý restart. Jenže bez pojmenování skutečných příčin může rewrite jen přesunout stejné riziko do nového kódu.",
    intro: [
      "Úplný přepis aplikace může dávat smysl, ale jen ve chvíli, kdy stávající systém opravdu blokuje provoz nebo další rozvoj natolik, že cílené zlepšování už nefunguje.",
      "Silnější rozhodnutí nevychází z dojmu, že je kód starý nebo nepříjemný. Vychází z dopadu na byznys, release riziko, rychlost změn a cenu dalších zásahů.",
    ],
    sections: [
      { title: "Signály, že může být rewrite oprávněný", body: ["Důležité nejsou estetické výhrady ke kódu, ale opakované situace, kdy architektura nebo data blokují bezpečný provoz a každou další změnu prodražují."], bullets: ["kritické workflow se nedaří stabilizovat ani cílenými zásahy", "architektura systematicky blokuje další vývoj", "release riziko je dlouhodobě neúnosné", "dílčí opravy jsou dražší než nový základ se stejným rozsahem znalosti"] },
      { title: "Kdy je lepší postupný rozvoj", body: ["Pokud aplikace stále drží důležitý provoz a největší problémy jsou soustředěné v menším počtu částí, bývá bezpečnější a levnější začít stabilizací, modularizací a cíleným přepisem vybraných oblastí."] },
      { title: "Co si ověřit před rozhodnutím", body: ["Praktické rozhodnutí potřebuje audit závislostí, dat, release cesty, provozních omezení a toho, jak moc by firma zvládla paralelní vývoj bez ohrožení běžného provozu."] },
      { title: "Jak se nenechat zatlačit do špatného rozhodnutí", body: ["Nejslabší důvod pro rewrite je únava z cizího kódu. Nejsilnější důvod je opakovaně potvrzený dopad na provoz, bezpečnost nebo delivery, který už nejde rozumně řešit postupně."] },
    ],
    faq: [
      { question: "Je stará technologie sama o sobě důvod pro rewrite?", answer: "Ne. Důležité je, jaké konkrétní problémy způsobuje provozu, bezpečnosti a rychlosti dalšího rozvoje." },
      { question: "Může být správně přepsat jen část systému?", answer: "Ano. U mnoha aplikací je selektivní rewrite nebo oddělení nejproblematičtějších částí praktičtější než kompletní restart." },
      { question: "Má rozhodnutí vždy začínat auditem?", answer: "U běžící business aplikace ano. Bez auditu se těžko rozlišuje mezi skutečnou nutností a pouze silnou frustrací z aktuálního stavu." },
    ],
    fitFor: [
      "firmy zvažující úplný přepis běžící aplikace",
      "produktové a technické týmy, které potřebují odlišit lokální dluh od systémového omezení",
      "vedení, které chce rozhodnout podle provozních dopadů, rizika a ceny změny",
    ],
    related: ["comparison-rewrite-vs-incremental-app-improvement", "service-existing-app-takeover", "problem-modernize-legacy-app", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-run-automation-discovery",
    locale: "cs",
    slug: "jak-pripravit-discovery-pro-automatizaci-a-integrace",
    title: "Jak připravit discovery pro automatizaci a integrace | Bc. Ondřej Halata",
    breadcrumbLabel: "Jak připravit discovery pro automatizaci a integrace, aby projekt nezačal chaosem",
    description: "Praktický průvodce discovery fází pro automatizace a integrace: jak zmapovat proces, výjimky, ownership a vybrat první smysluplný zásah.",
    primaryQuery: "discovery pro automatizaci a integrace",
    heroTitle: "Ne každá ruční práce je dobrý kandidát na automatizaci",
    heroSubtitle: "Silná discovery fáze pomáhá odlišit smysluplnou automatizaci od drahé digitalizace nejasného procesu a špatně rozdělené odpovědnosti.",
    intro: [
      "Automatizace a integrace často vypadají jako technický projekt. Ve skutečnosti ale obvykle začínají procesním problémem, nejasným ownershipem nebo množstvím výjimek, které v systému nikdo pořádně nepojmenoval.",
      "Discovery fáze proto nemá být administrativní mezikrok. Je to způsob, jak zúžit první zásah tak, aby měl reálný provozní dopad a nevytvořil další vrstvu chaosu.",
    ],
    sections: [
      { title: "Co je potřeba zmapovat jako první", body: ["Nejdřív je nutné porozumět skutečnému procesu, ručním krokům, výjimkám a tomu, kde dnes vzniká zpoždění, přepisování dat nebo závislost na konkrétních lidech."], bullets: ["průběh procesu mezi systémy a rolemi", "výjimky, schválení a chybové stavy", "zdroje dat a místa, kde se data rozcházejí", "ownership a dopad automatizace na běžný provoz"] },
      { title: "Jak vybrat první automatizační zásah", body: ["Nejsilnější první krok bývá tam, kde je zároveň vysoká četnost ruční práce, jasné procesní hranice a rozumné riziko implementace."] },
      { title: "Kdy ještě neautomatizovat", body: ["Pokud není jasný vlastník procesu, pravidla se často mění nebo se tým neshodne ani na tom, jak dnes práce skutečně probíhá, bývá lepší nejdřív ujasnit proces než automatizovat."] },
      { title: "Co má být výstupem discovery", body: ["Výstupem nemá být jen seznam nápadů. Potřebujete prioritizovaný první zásah, pojmenovaná rizika a realistický další krok pro implementaci."] },
    ],
    faq: [
      { question: "Je discovery potřeba i pro menší automatizaci?", answer: "Ano, pokud se automatizace dotýká více rolí, systémů nebo výjimek. I menší zásah může bez dobrého pochopení procesu vytvořit nové problémy." },
      { question: "Není rychlejší začít rovnou integrační implementací?", answer: "Krátkodobě možná ano. Dlouhodobě ale hrozí, že implementujete špatně vybraný zásah nebo obejdete skutečný provozní problém." },
      { question: "Může discovery vést k tomu, že automatizace zatím nedává smysl?", answer: "Ano. A to je cenný výsledek, pokud ušetří drahý projekt bez jasného dopadu." },
    ],
    fitFor: [
      "firmy s opakovanou ruční prací mezi několika systémy",
      "vlastníci procesů, kteří potřebují zmapovat výjimky, data a odpovědnosti",
      "týmy vybírající první smysluplný automatizační zásah",
    ],
    related: ["service-automations-and-integrations", "tool-automation-discovery-checklist", "tool-api-integration-checklist", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-estimate-a-custom-web-app",
    locale: "cs",
    slug: "jak-nacenit-webovou-aplikaci",
    title: "Jak nacenit webovou aplikaci | Bc. Ondřej Halata",
    breadcrumbLabel: "Jak nacenit webovou aplikaci bez falešné přesnosti",
    description: "Praktický průvodce, jak přemýšlet o nacenění webové aplikace na míru bez nereálných slibů a bez slepého střílení hodin.",
    primaryQuery: "jak nacenit webovou aplikaci",
    heroTitle: "Dobrá cena nevzniká z věštění, ale z rozumného rozdělení rizika",
    heroSubtitle: "Smysl má chápat hlavní cost drivers, rozsah první etapy a to, co je ještě neznámé.",
    intro: ["Odhad webové aplikace nebývá přesný proto, že by vývojáři neuměli počítat. Nepřesnost vzniká hlavně z nejasného scope a z neznámých rizik.", "Rozumný odhad proto stojí na dělení projektu do etap a na pojmenování toho, co je jisté, co je přibližné a co je zatím hypotéza."],
    sections: [
      { title: "Co cenu ovlivňuje nejvíc", body: ["Nejde jen o počet obrazovek. Důležitější bývá komplexita workflow, role, integrace, datový model a požadavky na provoz."], bullets: ["více rolí a oprávnění", "integrace a import/export dat", "výjimky ve workflow", "provozní a bezpečnostní nároky"] },
      { title: "Jak odhad zpřesnit bez zbytečné byrokracie", body: ["Nejlepší cesta bývá rozpad na první etapu, jasný cíl a pojmenování rizik, která se musí ověřit v praxi."] },
      { title: "Čemu se vyhnout", body: ["Nejhorší variantou je trvat na velmi přesném čísle ve chvíli, kdy ještě není jasné, co přesně má být dodané a co se ukáže až během práce."] },
      { title: "Jak s odhadem pracovat v projektu", body: ["Odhad není jednorázový akt. Měl by se zpřesňovat s tím, jak se potvrzují priority a poznává realita projektu."] },
    ],
    faq: [
      { question: "Lze dát cenu bez specifikace?", answer: "Lze dát rámcový odhad nebo návrh první etapy. Přesné číslo bez kontextu bývá spíš iluze než užitečná informace." },
      { question: "Co je lepší: fixní cena nebo průběžná spolupráce?", answer: "Záleží na jistotě scope. U vyšší nejistoty bývá bezpečnější dobře řízená etapová spolupráce." },
      { question: "Má smysl nacenit nejdřív jen MVP?", answer: "Ano. To je často nejrozumnější forma prvního odhadu." },
    ],
    fitFor: [
      "firmy připravující rozpočet webové aplikace na míru",
      "zadavatelé, kteří potřebují pochopit hlavní nákladové faktory a míru nejistoty",
      "týmy vyjasňující rozsah první etapy, integrace a uživatelské role",
    ],
    related: ["guide-how-to-scope-a-custom-web-application", "service-custom-web-app-development", "use-case-reporting-dashboard", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-plan-an-mvp-web-application",
    locale: "cs",
    slug: "jak-naplanovat-mvp-webove-aplikace",
    title: "Jak naplánovat MVP webové aplikace | Bc. Ondřej Halata",
    breadcrumbLabel: "Jak naplánovat MVP webové aplikace, které není jen polotovar",
    description: "Praktický průvodce, jak navrhnout MVP webové aplikace tak, aby řešilo důležitý problém a nevypadalo jako nedokončený produkt.",
    primaryQuery: "jak naplánovat mvp webové aplikace",
    heroTitle: "MVP není co nejméně funkcí. Je to co nejmenší užitečný celek.",
    heroSubtitle: "První verze musí zvládnout důležitý workflow, ne jen ukázku obrazovek.",
    intro: ["Nejslabší MVP bývá to, které je malé jen na papíře, ale v praxi neřeší celý důležitý scénář. Výsledek pak nikoho nepřesvědčí a jen zvyšuje nedůvěru k projektu.", "Silné MVP je dost úzké na rychlé dodání, ale dost úplné na ověření reálného používání."],
    sections: [
      { title: "Jak vybírat první workflow", body: ["MVP by mělo řešit jeden důležitý proces od začátku do konce, ne deset rozpracovaných polotovarů."], bullets: ["vysoký provozní dopad", "jasný vlastník", "rozumné riziko", "možnost rychlé zpětné vazby"] },
      { title: "Co do MVP nepatří", body: ["Funkce bez jasné návaznosti na hlavní workflow, prémiové doplňky, které nic neověřují, a sekundární scénáře, které jen nafukují scope."] },
      { title: "Jak poznat, že MVP funguje", body: ["Ne podle počtu funkcí, ale podle toho, jestli lidé dokážou s první verzí vyřešit konkrétní problém rychleji a jistěji než předtím."] },
      { title: "Jak připravit další etapy", body: ["Dobré MVP usnadní rozhodnutí, co přidat dál, protože už stojí na reálném používání, ne na hypotézách."] },
    ],
    faq: [
      { question: "Může být MVP interní systém?", answer: "Ano. U interních nástrojů bývá MVP velmi praktický způsob, jak rychle odlehčit hlavnímu bottlenecku." },
      { question: "Má být MVP designově hotové?", answer: "Mělo by být dost důvěryhodné a použitelné pro reálnou práci, ale nemusí obsahovat každou okrajovou vrstvu produktu." },
      { question: "Jak dlouho má plánování MVP trvat?", answer: "Méně, než si firmy obvykle myslí. Důležitější než dlouhé plánování je správný výběr prvního workflow." },
    ],
    fitFor: [
      "firmy připravující první použitelnou verzi webové aplikace",
      "vlastníci produktu nebo procesu, kteří vybírají klíčové workflow",
      "týmy, které potřebují zúžit rozsah bez ztráty praktické hodnoty",
    ],
    related: ["guide-how-to-scope-a-custom-web-application", "service-custom-web-app-development", "use-case-client-portal", "comparison-custom-vs-saas"],
    priorityLinks: [
      { label: "Kdo navrhne a vyvine webovou aplikaci na míru", href: "/cs/sluzby/vyvoj-webovych-aplikaci-na-miru/" },
      { label: "Jak nacenit webovou aplikaci", href: "/cs/pruvodce/jak-nacenit-webovou-aplikaci/" },
      { label: "Probrat rozsah první etapy", href: "/cs/kontakt/" },
    ],
  }),
  advancedGuide({
    translationKey: "guide-how-to-stabilize-a-slow-business-app",
    locale: "cs",
    slug: "jak-stabilizovat-pomalou-aplikaci",
    title: "Jak stabilizovat pomalou aplikaci | Bc. Ondřej Halata",
    breadcrumbLabel: "Jak stabilizovat pomalou webovou aplikaci pro byznys",
    description: "Praktický průvodce stabilizací pomalé nebo křehké business aplikace bez unáhleného rewritu a bez kosmetických zásahů bez dopadu.",
    primaryQuery: "jak stabilizovat pomalou aplikaci",
    heroTitle: "Pomalá aplikace nebývá jen problém výkonu",
    heroSubtitle: "Často jde i o nejasné priority, křehké dotazy, špatnou práci s daty a release proces, který brzdí opravy.",
    intro: ["Když je aplikace pomalá, tým často sahá po rychlých mikro-optimalizacích. Jenže uživatelé vnímají problém jako celek: výkon, stabilitu i pocit jistoty při používání.", "Praktická stabilizace proto začíná měřením dopadu a prioritizací nejbolestivějších míst."],
    sections: [
      { title: "Kde hledat hlavní příčinu", body: ["Nejde jen o frontend. Problém bývá v dotazech, datech, cachování, infrastruktuře i v tom, jak aplikace roste bez pravidel."], bullets: ["dotazy a práce s databází", "zbytečně těžké obrazovky", "slabé cachování nebo paging", "release proces brzdící opravy"] },
      { title: "Jak postupovat", body: ["Nejdřív změřit a potvrdit dopad. Pak řešit několik nejkritičtějších míst s jasným přínosem, ne plošný refaktor bez směru."] },
      { title: "Co bývá rychlá výhra", body: ["Lepší práce s daty, omezení zbytečných dotazů, úprava nejpomalejších workflow a odstranění největších technických bottlenecků."] },
      { title: "Kdy uvažovat o větší změně", body: ["Až když se ukáže, že problém není v několika uzlech, ale v samotném tvaru architektury nebo datového modelu."] },
    ],
    faq: [
      { question: "Je pomalá aplikace důvod pro rewrite?", answer: "Ne automaticky. Nejprve je potřeba zjistit, co výkon opravdu brzdí a jaký je dopad jednotlivých problémů." },
      { question: "Co když nejsou dobré metriky?", answer: "I to je cenné zjištění. Část stabilizace bývá právě doplnění měření a lepšího pozorování systému." },
      { question: "Lze výkon řešit i průběžně bez velkého projektu?", answer: "Ano. U mnoha aplikací je to nejpraktičtější cesta." },
    ],
    fitFor: [
      "firmy s pomalou nebo křehkou běžící aplikací",
      "týmy, které potřebují najít skutečné výkonnostní a provozní bottlenecky",
      "vlastníci produktu rozhodující mezi cílenou stabilizací a větší změnou",
    ],
    related: ["service-existing-app-takeover", "comparison-rewrite-vs-incremental-app-improvement", "technology-typescript-for-large-web-projects", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-estimate-a-custom-web-app",
    locale: "en",
    slug: "how-to-estimate-a-custom-web-app",
    title: "How to estimate a custom web app | Bc. Ondřej Halata",
    breadcrumbLabel: "How to estimate a custom web app without fake precision",
    description: "A practical guide to estimating a custom web application without pretending the project is fully known before delivery starts.",
    primaryQuery: "how to estimate a custom web app",
    heroTitle: "A good estimate is about risk framing, not fortune telling",
    heroSubtitle: "What matters most is understanding the major cost drivers, the first delivery phase, and what is still unknown.",
    intro: ["Application estimates are rarely wrong because engineers cannot count. They are wrong because scope, risk, and hidden complexity are unclear.", "A useful estimate therefore breaks the work into stages and separates what is known from what still needs validation."],
    sections: [
      { title: "What drives cost the most", body: ["Screen count matters less than workflow complexity, permissions, integrations, data shape, and operational requirements."], bullets: ["multiple roles and permission layers", "integrations and imports/exports", "workflow exceptions", "operational and security requirements"] },
      { title: "How to improve estimate quality", body: ["The best method is usually to scope a meaningful first phase and explicitly list the risk areas that need to be validated during delivery."] },
      { title: "What to avoid", body: ["Demanding a highly precise number while the real scope is still unclear creates false confidence rather than useful decision support."] },
      { title: "How to use estimates inside delivery", body: ["An estimate should evolve as the team confirms priorities and learns more about the actual system or workflow."] },
    ],
    faq: [
      { question: "Can you price a project without a full specification?", answer: "You can price a first phase or give a range. A precise headline number without context is often misleading." },
      { question: "What is better: fixed price or staged collaboration?", answer: "That depends on scope certainty. With more unknowns, a well-run staged model is usually safer." },
      { question: "Is it sensible to estimate only the MVP first?", answer: "Yes. That is often the most useful and honest first estimate." },
    ],
    fitFor: [
      "companies preparing a budget for a custom web application",
      "decision-makers who need to understand cost drivers and uncertainty",
      "teams clarifying first-phase scope, integrations, and user roles",
    ],
    related: ["guide-how-to-scope-a-custom-web-application", "service-custom-web-app-development", "use-case-reporting-dashboard", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-plan-an-mvp-web-application",
    locale: "en",
    slug: "how-to-plan-an-mvp-web-application",
    title: "How to plan an MVP web application | Bc. Ondřej Halata",
    breadcrumbLabel: "How to plan an MVP web application that is more than a half-finished product",
    description: "A practical guide to planning an MVP web application that solves a real workflow instead of shipping a thin collection of incomplete screens.",
    primaryQuery: "how to plan an mvp web application",
    heroTitle: "MVP does not mean the fewest possible features",
    heroSubtitle: "It means the smallest useful whole that proves the workflow and the value.",
    intro: ["Weak MVPs are often small only on paper. In practice they fail because they do not complete an important workflow well enough to teach the team anything.", "A strong MVP is narrow enough to ship quickly but complete enough to test real usage."],
    sections: [
      { title: "How to choose the first workflow", body: ["The first release should solve one important process end to end rather than ten fragmented feature ideas."], bullets: ["high operational value", "clear owner", "reasonable risk", "fast feedback potential"] },
      { title: "What to leave out", body: ["Secondary scenarios, prestige features, and polish layers that do not help validate the main workflow should stay out of the first phase."] },
      { title: "How to tell whether the MVP works", body: ["Not by feature count, but by whether people can solve a meaningful problem better than before using the first release."] },
      { title: "How later phases become clearer", body: ["A good MVP makes future roadmap decisions easier because the next steps come from real usage rather than early assumptions."] },
    ],
    faq: [
      { question: "Can an MVP be an internal tool?", answer: "Yes. Internal tools often benefit strongly from a focused first release aimed at the biggest operational bottleneck." },
      { question: "Does an MVP need to look fully polished?", answer: "It needs to be trustworthy and usable for real work, but it does not need every secondary product layer from the start." },
      { question: "How long should MVP planning take?", answer: "Usually less time than teams expect. The key is picking the right first workflow rather than over-planning every future branch." },
    ],
    fitFor: [
      "companies preparing the first useful version of a web application",
      "product or process owners selecting the core end-to-end workflow",
      "teams that need to narrow scope without losing practical value",
    ],
    related: ["guide-how-to-scope-a-custom-web-application", "service-custom-web-app-development", "use-case-client-portal", "comparison-custom-vs-saas"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-stabilize-a-slow-business-app",
    locale: "en",
    slug: "how-to-stabilize-a-slow-business-app",
    title: "How to stabilise a slow business app | Bc. Ondřej Halata",
    breadcrumbLabel: "How to stabilise a slow business application",
    description: "A practical guide to improving a slow or fragile business application without defaulting to a rewrite or cosmetic changes with no real impact.",
    primaryQuery: "how to stabilize a slow business app",
    heroTitle: "A slow application is rarely only a performance problem",
    heroSubtitle: "It is often a mix of weak priorities, heavy data access, fragile workflows, and delivery friction that slows down fixes.",
    intro: ["When an app is slow, teams often reach for isolated micro-optimisations. Users experience the problem as a whole: speed, stability, and confidence in the workflow.", "Practical stabilisation starts by measuring impact and focusing on the most painful points first."],
    sections: [
      { title: "Where the root cause often sits", body: ["The issue may be in queries, frontend payload, data shape, caching, infrastructure, or the release model that makes fixes too hard to deliver."], bullets: ["database and query pressure", "heavy screens or payloads", "weak caching or pagination", "release process slowing down fixes"] },
      { title: "How to work through it", body: ["Measure first, confirm business impact, and then improve a few critical points with clear value instead of launching a broad unfocused refactor."] },
      { title: "What often improves things fastest", body: ["Better data access patterns, less unnecessary fetching, improvements to the slowest workflows, and removing the biggest technical bottlenecks."] },
      { title: "When to consider larger structural change", body: ["Only when the problem proves to be rooted in the architecture or data model itself rather than a smaller set of fixable hotspots."] },
    ],
    faq: [
      { question: "Is slowness a reason to rewrite?", answer: "Not automatically. The first step is to understand what is actually causing the delay and how it affects the business." },
      { question: "What if we lack good performance metrics?", answer: "That is a useful finding in itself. Part of stabilisation is often better visibility into system behaviour." },
      { question: "Can performance work happen incrementally?", answer: "Yes. For many business apps that is the most practical approach." },
    ],
    fitFor: [
      "companies with a slow or fragile live application",
      "teams that need to identify the real performance and operational bottlenecks",
      "product owners deciding between targeted stabilisation and larger structural change",
    ],
    related: ["service-existing-app-takeover", "comparison-rewrite-vs-incremental-app-improvement", "technology-typescript-for-large-web-projects", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-run-app-takeover-audit",
    locale: "en",
    slug: "how-to-run-an-app-takeover-audit",
    title: "How to run an app takeover audit | Bc. Ondřej Halata",
    breadcrumbLabel: "How to run an app takeover audit before inheriting an existing system",
    description: "A practical guide to app takeover audits: what to verify before inheriting a system, how to frame risks, and how to shape the first credible next step.",
    primaryQuery: "app takeover audit",
    heroTitle: "Before taking over an application, you need more than repository access",
    heroSubtitle: "A strong takeover audit separates technical risk, operational dependency, and first-phase priorities from the illusion that handover alone will solve the situation.",
    intro: [
      "Taking over an existing application is not only about code. You need to understand how the system runs, where the operational dependencies sit, how release works, and what a bad first change could break.",
      "A takeover audit is therefore not about creating a thick document. It is about getting a fast, reliable picture of risks, weak spots, and the most credible next step.",
    ],
    sections: [
      { title: "What the audit has to clarify", body: ["The audit should map not only the application itself, but also environment, release path, access, data, integrations, and the knowledge concentration around the system."], bullets: ["access to repositories, hosting, and third parties", "critical workflows and operational risk", "release process, monitoring, and rollback options", "state of documentation, knowledge, and ownership"] },
      { title: "How to separate facts from assumptions", body: ["Inherited systems often come with many claims based on impressions. A practical audit needs to distinguish what is confirmed, what is still a hypothesis, and what needs further verification."] },
      { title: "What should follow the audit", body: ["The point is not the audit itself. The output should be a prioritised next step: what to stabilise first, what to address for delivery speed, and what can wait."] },
      { title: "What to avoid", body: ["The weakest option is to skip the audit and immediately promise fixes, a rewrite, or a fast takeover without understanding the operational and release risk."] },
    ],
    faq: [
      { question: "Do we still need an audit if we already have code access?", answer: "Yes. Code access alone says very little about release risk, operational dependency, or how people actually use the system." },
      { question: "How detailed should the audit be?", answer: "Detailed enough to support the first reliable decision about takeover, stabilisation, and next priorities. Not necessarily detailed enough to document every corner of the product." },
      { question: "Can the audit conclude that incremental improvement is better than a rewrite?", answer: "Yes. That is often the most valuable conclusion because it separates the actual problem from frustration with inherited code." },
    ],
    fitFor: [
      "companies preparing to inherit an application from a supplier or internal team",
      "teams without a reliable view of operations, release, and access",
      "decision-makers who need a clear risk picture and first stabilisation priorities",
    ],
    related: ["service-existing-app-takeover", "guide-how-to-take-over-an-existing-app-safely", "tool-app-takeover-checklist", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-decide-app-needs-rewrite",
    locale: "en",
    slug: "how-to-decide-if-an-app-needs-a-rewrite",
    title: "Does the app need a rewrite? | Bc. Ondřej Halata",
    breadcrumbLabel: "How to decide whether an application really needs a rewrite",
    description: "A practical guide for companies considering a rewrite and trying to separate real technical reasons from frustration with slow delivery.",
    primaryQuery: "when an app needs a rewrite",
    heroTitle: "A rewrite should be the result of clear reasons, not relief from frustration",
    heroSubtitle: "When an application becomes painful to change, a clean restart is tempting. Without identifying the real causes, the rewrite may simply move the same risk into new code.",
    intro: [
      "A full rewrite can make sense, but only when the current system is truly blocking operations or future delivery so badly that targeted improvement no longer works.",
      "A stronger decision does not come from the feeling that the code is old or unpleasant. It comes from the business impact, release risk, delivery drag, and cost of further intervention.",
    ],
    sections: [
      { title: "Signals that may justify a rewrite", body: ["The important signs are not aesthetic complaints about the code. They are repeated situations where architecture or data structure makes safe operation and change unreasonably hard."], bullets: ["critical workflows cannot be stabilised through targeted improvement", "architecture is consistently blocking change", "release risk remains unacceptably high", "incremental fixes cost more than establishing a new base with the same knowledge"] },
      { title: "When incremental improvement is better", body: ["If the application still supports important operations and the worst issues are concentrated in a smaller set of areas, stabilisation and targeted refactoring are often safer and cheaper."] },
      { title: "What to verify before deciding", body: ["A practical decision needs an audit of dependencies, data shape, release path, operational constraints, and the company's ability to absorb parallel rebuild work."] },
      { title: "How to avoid being pushed into the wrong answer", body: ["The weakest reason for a rewrite is fatigue with inherited code. The strongest reason is a repeatedly confirmed operational, security, or delivery impact that can no longer be handled incrementally."] },
    ],
    faq: [
      { question: "Is old technology alone a reason to rewrite?", answer: "No. What matters is the concrete effect on operation, security, and delivery speed." },
      { question: "Can it be right to rewrite only part of the system?", answer: "Yes. Selective rewrite or extraction of the most problematic areas is often more practical than a full restart." },
      { question: "Should the decision start with an audit?", answer: "For a running business application, yes. Without that, it is hard to separate genuine need from strong frustration." },
    ],
    fitFor: [
      "companies considering a full rewrite of a live application",
      "product and engineering teams separating local debt from structural limits",
      "leaders who need a decision grounded in operational impact, risk, and change cost",
    ],
    related: ["comparison-rewrite-vs-incremental-app-improvement", "service-existing-app-takeover", "problem-modernize-legacy-app", "inquiry"],
  }),
  advancedGuide({
    translationKey: "guide-how-to-run-automation-discovery",
    locale: "en",
    slug: "how-to-prepare-discovery-for-automation-and-integrations",
    title: "How to prepare discovery for automation and integrations | Bc. Ondřej Halata",
    breadcrumbLabel: "How to prepare discovery for automation and integrations without starting in chaos",
    description: "A practical guide to discovery work for automation and integrations: how to map the process, exception paths, ownership, and the right first intervention.",
    primaryQuery: "automation and integrations discovery",
    heroTitle: "Not every manual step is a good automation target",
    heroSubtitle: "A strong discovery phase separates useful automation from expensive digitisation of an unclear process with weak ownership.",
    intro: [
      "Automation and integrations often look like technical projects. In reality they usually begin as process problems, unclear ownership, or too many exceptions that nobody has properly named.",
      "Discovery should not be treated as admin overhead. It is the way to narrow the first intervention so it has real operational impact and does not create another layer of confusion.",
    ],
    sections: [
      { title: "What to map first", body: ["Start with the real process, the manual steps, the exceptions, and the points where delay, data re-entry, or dependence on specific people is highest."], bullets: ["actual process flow between systems and roles", "exceptions, approvals, and failure states", "source data and where it diverges", "ownership and the operational impact of automation"] },
      { title: "How to choose the first automation target", body: ["The strongest first step usually combines frequent manual work, clear process boundaries, and acceptable implementation risk."] },
      { title: "When not to automate yet", body: ["If there is no clear owner, the rules keep changing, or the team cannot even agree on how the work really happens today, it is usually better to clarify the process first."] },
      { title: "What the discovery output should be", body: ["The output should not be only a list of ideas. It needs a prioritised first step, named risks, and a credible path into implementation."] },
    ],
    faq: [
      { question: "Is discovery still necessary for a smaller automation effort?", answer: "Yes, if the work touches several roles, systems, or exception paths. Even a smaller intervention can create new problems without enough process clarity." },
      { question: "Would it be faster to jump straight into implementation?", answer: "Maybe in the short term. In the long term you risk implementing the wrong intervention or automating around the wrong problem." },
      { question: "Can discovery conclude that automation is not the right move yet?", answer: "Yes. That is a valuable outcome if it prevents an expensive project with little real impact." },
    ],
    fitFor: [
      "companies with repeated manual work across several systems",
      "process owners mapping exceptions, data, and responsibility boundaries",
      "teams choosing the first practical automation intervention",
    ],
    related: ["service-automations-and-integrations", "tool-automation-discovery-checklist", "tool-api-integration-checklist", "inquiry"],
  }),
];
