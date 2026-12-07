import type { Metadata } from "next";

import { DefectReportForm } from "@/components/DefectReportForm";
import { defectReportConfig } from "@/lib/defect-report";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/lib/site";

// (legal) layout načítá jen globals.css; bez migration.css se rozpadne patička.
import "@/app/migration.css";
import "./hlaseni-vad.css";

// Servisní stránka pro pověřené pracovníky klienta. Do vyhledávačů ani do
// sitemap nepatří, proto není ani v config/seo-redirects.ts mezi
// nonRegistryHtmlRoutes (ty validátor vyžaduje indexovatelné).
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Hlášení vad | Halatao",
  description: "Servisní formulář pro hlášení vad dodaného softwaru.",
  alternates: {
    canonical: "/hlaseni-vad/",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function DefectReportPage() {
  return (
    <>
      <SiteHeader locale="cs" />
      <main className="page-shell">
        <div className="page-stack page-stack-generic">
          <section className="hero-panel">
            <div className="hero-inner">
              <p className="eyebrow">Servis dodaného softwaru</p>
              <h1>Hlášení vad</h1>
              <p className="hero-copy">
                Formulář pro pověřené pracovníky ČVUT, kteří hlásí vadu v dodaném softwaru. Závady na kolejích,
                v budovách nebo ve vybavení sem nepatří.
              </p>
            </div>
          </section>

          <section className="band-section">
            <div className="band-shell defect-shell">
              <dl className="defect-terms" aria-label="Servisní podmínky">
                <div>
                  <dt>Servisní doba</dt>
                  <dd>Pracovní dny 8:00–16:00</dd>
                </div>
                <div>
                  <dt>Kritická vada</dt>
                  <dd>Reakce do 1&nbsp;hodiny, oprava do 4&nbsp;hodin v&nbsp;servisní době</dd>
                </div>
                <div>
                  <dt>Když formulář nejde odeslat</dt>
                  <dd>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                    <br />
                    <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>
                  </dd>
                </div>
              </dl>

              <div className="defect-layout">
                <DefectReportForm />

                <aside className="defect-aside">
                  <section>
                    <h2>Co se stane po odeslání</h2>
                    <ol>
                      <li>Hlášení se uloží s&nbsp;časem odeslání a&nbsp;dostane číslo, které uvidíte hned po odeslání.</li>
                      {defectReportConfig.emailConfirmation ? (
                        <li>Na zadaný e-mail přijde automatické potvrzení s&nbsp;tímto číslem.</li>
                      ) : null}
                      <li>Kritickou vadu dostane okamžitě odpovědná osoba i&nbsp;její záskok.</li>
                      <li>
                        Potvrzení o&nbsp;přijetí není odpověď. Na hlášení reaguje člověk, u&nbsp;kritické vady do 1&nbsp;hodiny
                        v&nbsp;servisní době.
                      </li>
                    </ol>
                  </section>
                  <section>
                    <h2>Co do hlášení nepatří</h2>
                    <p>
                      Hesla, osobní údaje studentů ani platební údaje. Neposílejte je ve formuláři ani na snímku obrazovky.
                    </p>
                  </section>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter locale="cs" />
    </>
  );
}
