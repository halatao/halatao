import type { Metadata } from "next";
import { Archivo, Schibsted_Grotesk } from "next/font/google";

import "@/web/base.css";
import { AnalyticsNoScript, AnalyticsScripts } from "@/components/AnalyticsScripts";
import { siteConfig } from "@/lib/site";
import { WebAnalytics } from "@/web/WebAnalytics";
import { WebMotion } from "@/web/WebMotion";

const display = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--f-display",
  adjustFontFallback: false,
});

const sans = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--f-sans",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
};

export default function WebLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${display.variable} ${sans.variable}`} lang="cs" suppressHydrationWarning>
      <head>
        {/* Scroll reveals may hide content only while .js is set; if WebMotion has not started
            within 3 s (script failed), .js is removed and everything is shown. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){var r=document.documentElement;if(!r.classList.contains('mo'))r.classList.remove('js')},3000)",
          }}
        />
      </head>
      <body>
        <AnalyticsScripts />
        <AnalyticsNoScript />
        <WebAnalytics />
        <WebMotion />
        {children}
      </body>
    </html>
  );
}
