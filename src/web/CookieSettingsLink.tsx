"use client";

import type { ReactNode } from "react";

import { SHOW_CONSENT_PREFERENCES_EVENT } from "@/lib/consent";

/** Footer link that reopens the cookie consent preferences. */
export function CookieSettingsLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href="#"
      onClick={(event) => {
        event.preventDefault();
        window.dispatchEvent(new Event(SHOW_CONSENT_PREFERENCES_EVENT));
      }}
      role="button"
    >
      {children}
    </a>
  );
}
