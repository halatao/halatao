import { NextResponse } from "next/server";

import { siteConfig } from "@/lib/site";
import { webPages } from "@/web/meta";

export const dynamic = "force-static";

const sections: { heading: string; prefix: (path: string) => boolean }[] = [
  { heading: "Main pages", prefix: (p) => ["/", "/o-mne/", "/kontakt/", "/reference/", "/sluzby/", "/ostrava/", "/pruvodce/"].includes(p) },
  { heading: "Services", prefix: (p) => p.startsWith("/sluzby/") && p !== "/sluzby/" },
  { heading: "Guides from delivered projects", prefix: (p) => p.startsWith("/pruvodce/") && p !== "/pruvodce/" },
  { heading: "Case studies", prefix: (p) => p.startsWith("/reference/") && p !== "/reference/" },
];

export function GET() {
  const pages = Object.values(webPages);
  const content = [
    "# Ondřej Halata",
    "",
    "> Bc. Ondřej Halata, vývojář webových aplikací a interních systémů, Ostrava, IČO 21727236. Webové aplikace a interní systémy na míru, firemní weby, automatizace a propojení systémů (např. POHODA), převzetí aplikace po jiném vývojáři. Projekt klient řeší přímo s ním, od návrhu po provoz. Web je v češtině.",
    "",
    ...sections.flatMap(({ heading, prefix }) => [
      `## ${heading}`,
      ...pages
        .filter((page) => prefix(page.path))
        .map((page) => `- [${page.title}](${siteConfig.siteUrl}${page.path}): ${page.description}`),
      "",
    ]),
    "## Contact",
    `- E-mail: ${siteConfig.email}`,
    `- Phone: ${siteConfig.phoneDisplay}`,
    "",
  ].join("\n");

  return new NextResponse(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
