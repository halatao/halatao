"use client";

import { type CSSProperties, type FocusEvent, type FormEvent, type ReactNode, useRef, useState } from "react";

import { trackAnalyticsEvent } from "@/lib/analytics";
import { trackOpenAiAdsLead } from "@/lib/openai-ads";

// Same Formspree form and analytics events as the previous site's InquiryForm.
const ENDPOINT = "https://formspree.io/f/maqdndyk";
const FORM_ID = "project_inquiry";

type Status = "idle" | "pending" | "sent" | "error";

export function InquiryForm({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const started = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if ((data.get("website") as string) !== "") {
      setStatus("sent");
      return;
    }
    setStatus("pending");
    const payload = {
      type: data.get("type"),
      message: data.get("message"),
      name: data.get("name"),
      company: data.get("company"),
      email: data.get("email"),
      phone: data.get("phone"),
      page: window.location.pathname,
      locale: "cs",
    };
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        trackAnalyticsEvent("form_submit_error", { error_type: "http", form_id: FORM_ID });
        setStatus("error");
        return;
      }
      trackAnalyticsEvent("generate_lead", { form_id: FORM_ID, lead_type: FORM_ID });
      trackOpenAiAdsLead();
      form.reset();
      setStatus("sent");
    } catch {
      trackAnalyticsEvent("form_submit_error", { error_type: "network", form_id: FORM_ID });
      setStatus("error");
    }
  }

  // The chosen option is shown in a text span (it wraps like the design); the select sits invisibly on top.
  function syncChoice(form: HTMLFormElement) {
    form.querySelectorAll<HTMLSelectElement>(".sel select").forEach((select) => {
      const label = select.parentElement?.querySelector(".selv");
      if (label) label.textContent = select.value;
    });
  }

  function onFocusCapture(event: FocusEvent<HTMLFormElement>) {
    if (started.current || (event.target instanceof HTMLInputElement && event.target.name === "website")) return;
    started.current = true;
    trackAnalyticsEvent("form_start", { form_id: FORM_ID });
  }

  return (
    <form
      aria-busy={status === "pending"}
      className={className}
      data-status={status}
      onChange={(event) => syncChoice(event.currentTarget)}
      onFocusCapture={onFocusCapture}
      onReset={(event) => {
        const form = event.currentTarget;
        setTimeout(() => syncChoice(form));
      }}
      onSubmit={onSubmit}
      style={style}
    >
      <input aria-hidden="true" autoComplete="off" className="hp" name="website" tabIndex={-1} />
      {children}
      {status === "sent" || status === "error" ? (
        <p className={`fstatus ${status}`} role="status">
          {status === "sent"
            ? "Děkuji, poptávku mám. Ozvu se do 2 hodin v pracovní dny."
            : "Odeslání se nepovedlo. Zkuste to prosím znovu, nebo napište na ondrej@halatao.cz."}
        </p>
      ) : null}
    </form>
  );
}
