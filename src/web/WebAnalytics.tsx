"use client";

import { useEffect } from "react";

import { trackAnalyticsEvent } from "@/lib/analytics";

// Click tracking for the new site's calls to action. Runs next to the shared AnalyticsEvents,
// which already covers e-mail, phone and Calendly links, so those are skipped here.
// Events go to the dataLayer only after analytics consent (trackAnalyticsEvent checks it).

function locationOf(el: Element): string {
  if (el.closest(".fcta")) return "floating";
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  const section = el.closest("section");
  if (section?.id) return section.id;
  const heading = section?.querySelector("h1, h2")?.textContent?.trim();
  if (heading) return heading.slice(0, 60);
  return "page";
}

function textOf(el: Element): string {
  // Cards are whole links; their heading names them better than all of their text.
  const heading = el.querySelector("h2, h3, h4, b, strong");
  return ((heading ?? el).textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
}

export function WebAnalytics() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.protocol === "mailto:" || link.protocol === "tel:" || link.hostname.endsWith("calendly.com")) return;

      const url = new URL(link.href, window.location.href);
      const internal = url.origin === window.location.origin;
      const params = { cta_location: locationOf(link), cta_text: textOf(link), target_path: internal ? url.pathname + url.hash : url.hostname };

      if (!internal) {
        trackAnalyticsEvent("outbound_click", params);
      } else if (url.pathname.startsWith("/kontakt") || url.hash === "#kontakt" || url.hash === "#formular") {
        trackAnalyticsEvent("contact_cta_click", params);
      } else if (url.pathname.startsWith("/sluzby/") || url.pathname === "/ostrava/") {
        trackAnalyticsEvent("service_cta_click", params);
      } else if (url.pathname.startsWith("/reference/")) {
        trackAnalyticsEvent("reference_click", params);
      } else if (url.pathname.startsWith("/pruvodce/")) {
        trackAnalyticsEvent("guide_click", params);
      }
    }

    function onChange(event: Event) {
      if (!(event.target instanceof HTMLSelectElement) || event.target.name !== "type") return;
      trackAnalyticsEvent("project_type_select", { project_type: event.target.value, cta_location: locationOf(event.target) });
    }

    document.addEventListener("click", onClick);
    document.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("change", onChange);
    };
  }, []);

  return null;
}
