"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";

import { defectReportConfig } from "@/lib/defect-report";
import { siteConfig } from "@/lib/site";

const MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024;
const SCREENSHOT_TYPES = ["image/png", "image/jpeg", "image/webp"];
const NUMBER_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const TIME_ZONE = "Europe/Prague";

type Severity = "kriticka" | "bezna";
type Workaround = "ano" | "ne" | "nevim";

type SentReport = {
  number: string;
  submittedAt: string;
  email: string;
  critical: boolean;
  screenshotDropped: boolean;
};

const workaroundLabels: Record<Workaround, string> = {
  ano: "Ano",
  ne: "Ne",
  nevim: "Nevím",
};

function createReportNumber(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? "00";
  const random = crypto.getRandomValues(new Uint8Array(4));
  const suffix = Array.from(random, (byte) => NUMBER_ALPHABET[byte % NUMBER_ALPHABET.length]).join("");
  return `HV-${part("year")}${part("month")}${part("day")}-${suffix}`;
}

function formatPragueTime(date: Date) {
  return new Intl.DateTimeFormat("cs-CZ", {
    timeZone: TIME_ZONE,
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function text(source: FormData, name: string) {
  const value = source.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function buildMailtoHref(number: string, fields: Array<[string, string]>) {
  const body = fields
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
  const subject = `Hlášení vady ${number}`;
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function DefectReportForm() {
  const [severity, setSeverity] = useState<Severity | "">("");
  const [workaround, setWorkaround] = useState<Workaround | "">("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<{ message: string; mailto: string } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [sent, setSent] = useState<SentReport | null>(null);
  const [formKey, setFormKey] = useState(0);
  const pendingNumber = useRef<string | null>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const [nowLocal, setNowLocal] = useState<string | undefined>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // max pro datetime-local: nejde nahlásit vadu z budoucnosti
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    setNowLocal(now.toISOString().slice(0, 16));
  }, [formKey]);

  useEffect(() => {
    if (sent) resultHeading.current?.focus();
  }, [sent]);

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setFileError(null);
    event.target.setCustomValidity("");
    if (!file) return;

    let problem: string | null = null;
    if (!SCREENSHOT_TYPES.includes(file.type)) {
      problem = "Přiložte obrázek ve formátu PNG, JPG nebo WebP.";
    } else if (file.size > MAX_SCREENSHOT_BYTES) {
      problem = "Snímek je větší než 5 MB. Zmenšete ho nebo ořízněte.";
    }
    if (problem) {
      setFileError(problem);
      event.target.setCustomValidity(problem);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const source = new FormData(form);
    setError(null);

    const now = new Date();
    const number = pendingNumber.current ?? createReportNumber(now);
    pendingNumber.current = number;
    const submittedAt = formatPragueTime(now);

    const critical = source.get("zavaznost") === "kriticka";
    const system = text(source, "cast_systemu");
    const workaroundValue = source.get("nahradni_postup") as Workaround | null;
    const workaroundDetail = text(source, "jaky_nahradni_postup");
    const occurredRaw = text(source, "kdy_se_objevila");
    const occurred = occurredRaw ? formatPragueTime(new Date(occurredRaw)) : "";
    const email = text(source, "email");
    const screenshot = source.get("snimek");
    const hasScreenshot = screenshot instanceof File && screenshot.size > 0;

    const fields: Array<[string, string, string]> = [
      ["cislo_hlaseni", "Číslo hlášení", number],
      ["nahlaseno", "Nahlášeno", submittedAt],
      ["zavaznost", "Závažnost", critical ? "KRITICKÁ" : "běžná"],
      ["cast_systemu", "Dotčená část systému", system],
      ["co_nefunguje", "Co nefunguje", text(source, "co_nefunguje")],
      ["koho_se_tyka", "Koho se to týká", text(source, "koho_se_tyka")],
      [
        "nahradni_postup",
        "Náhradní postup",
        workaroundValue
          ? `${workaroundLabels[workaroundValue]}${workaroundDetail ? `: ${workaroundDetail}` : ""}`
          : "",
      ],
      ["kdy_se_objevila", "Kdy se vada objevila", occurred],
      ["kroky_k_zopakovani", "Kroky k zopakování", text(source, "kroky_k_zopakovani")],
      ["email", "Kontaktní e-mail", email],
      ["telefon", "Telefon", text(source, "telefon")],
    ];
    const mailto = buildMailtoHref(
      number,
      fields.map(([, label, value]) => [label, value]),
    );

    // Honeypot vyplňují jen roboti. Tváříme se, že je hotovo, a nic neodesíláme.
    if (text(source, "_gotcha")) {
      setSent({ number, submittedAt, email, critical: false, screenshotDropped: false });
      return;
    }

    const subject = `${critical ? "KRITICKÁ VADA" : "Hlášení vady"} ${number}: ${system}`;
    const build = (withScreenshot: boolean) => {
      const body = new FormData();
      body.append("subject", subject);
      body.append("_subject", subject);
      body.append("typ", "hlaseni-vady");
      for (const [name, , value] of fields) {
        if (value) body.append(name, value);
      }
      if (withScreenshot && hasScreenshot) body.append("snimek", screenshot);
      return body;
    };
    const post = (body: FormData) =>
      fetch(defectReportConfig.endpoint, { method: "POST", headers: { Accept: "application/json" }, body });

    setPending(true);
    try {
      let response = await post(build(true));
      let screenshotDropped = false;

      // Formspree bere přílohy jen v placených tarifech. Když s přílohou
      // neprojde, pošleme hlášení bez ní a o snímek si řekneme e-mailem.
      if (!response.ok && hasScreenshot && response.status !== 429) {
        response = await post(build(false));
        screenshotDropped = response.ok;
      }

      if (!response.ok) {
        setError({
          message:
            response.status === 429
              ? "Formulář teď přijímá příliš mnoho odeslání. Zkuste to za chvíli, nebo hlášení pošlete e-mailem."
              : "Hlášení se nepodařilo odeslat. Zkuste to znovu, nebo ho pošlete e-mailem.",
          mailto,
        });
        return;
      }

      pendingNumber.current = null;
      setSent({ number, submittedAt, email, critical, screenshotDropped });
    } catch {
      setError({
        message: "Hlášení se nepodařilo odeslat, nejspíš kvůli připojení. Zkuste to znovu, nebo ho pošlete e-mailem.",
        mailto,
      });
    } finally {
      setPending(false);
    }
  }

  async function copyNumber(number: string) {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function startNewReport() {
    setSent(null);
    setCopied(false);
    setSeverity("");
    setWorkaround("");
    setError(null);
    setFileError(null);
    setFormKey((key) => key + 1);
  }

  if (sent) {
    return (
      <section className="defect-card defect-result" aria-live="polite">
        <p className="defect-result-label">Hlášení přijato</p>
        <h2 ref={resultHeading} tabIndex={-1}>
          Číslo hlášení <span className="defect-number">{sent.number}</span>
        </h2>
        <button className="defect-copy" onClick={() => copyNumber(sent.number)} type="button">
          {copied ? "Zkopírováno" : "Zkopírovat číslo"}
        </button>
        <p>
          Uloženo {sent.submittedAt}.{" "}
          {defectReportConfig.emailConfirmation ? (
            <>
              Potvrzení s&nbsp;tímto číslem přijde na <strong>{sent.email}</strong>.{" "}
            </>
          ) : (
            "Číslo si poznamenejte. "
          )}
          Uvádějte ho při další komunikaci o&nbsp;této vadě.
        </p>
        {sent.critical ? (
          <p className="defect-result-critical">
            Kritickou vadu dostala odpovědná osoba i&nbsp;záskok. Pokud se vám v&nbsp;servisní době do 1&nbsp;hodiny nikdo
            neozve, volejte <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>.
          </p>
        ) : (
          <p>Potvrzení o&nbsp;přijetí není odpověď. Na hlášení zareaguje člověk.</p>
        )}
        {sent.screenshotDropped ? (
          <p className="defect-result-warning">
            Snímek obrazovky se k&nbsp;hlášení nepodařilo přiložit. Pošlete ho prosím na{" "}
            <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Snímek k hlášení ${sent.number}`)}`}>
              {siteConfig.email}
            </a>{" "}
            a&nbsp;do předmětu uveďte číslo hlášení.
          </p>
        ) : null}
        <button className="button button-secondary" onClick={startNewReport} type="button">
          Nahlásit další vadu
        </button>
      </section>
    );
  }

  return (
    <form className="defect-card defect-form" key={formKey} onSubmit={onSubmit}>
      <p className="defect-required-note">Povinná pole jsou označená *.</p>

      <input aria-hidden="true" autoComplete="off" className="honeypot" name="_gotcha" tabIndex={-1} />

      <fieldset>
        <legend>Vada</legend>

        <label className="defect-field">
          <span>Dotčená část systému *</span>
          <input aria-describedby="hint-cast" name="cast_systemu" required type="text" />
          <small id="hint-cast">Modul, obrazovka nebo adresa stránky, kde se vada projevuje.</small>
        </label>

        <div className="defect-field" role="radiogroup" aria-labelledby="label-zavaznost" aria-required="true">
          <span id="label-zavaznost">Závažnost *</span>
          <div className="defect-choices defect-choices-severity">
            <label className={`defect-choice${severity === "kriticka" ? " is-selected" : ""}`}>
              <input
                checked={severity === "kriticka"}
                name="zavaznost"
                onChange={() => setSeverity("kriticka")}
                required
                type="radio"
                value="kriticka"
              />
              <span>
                <strong>Kritická</strong>
                <small>Systém nebo jeho klíčová část nejde používat a&nbsp;náhradní postup neexistuje.</small>
              </span>
            </label>
            <label className={`defect-choice${severity === "bezna" ? " is-selected" : ""}`}>
              <input
                checked={severity === "bezna"}
                name="zavaznost"
                onChange={() => setSeverity("bezna")}
                type="radio"
                value="bezna"
              />
              <span>
                <strong>Běžná</strong>
                <small>Něco nefunguje, jak má, ale dá se pracovat dál.</small>
              </span>
            </label>
          </div>
        </div>

        <label className="defect-field">
          <span>Co nefunguje *</span>
          <textarea aria-describedby="hint-popis" name="co_nefunguje" required rows={5} />
          <small id="hint-popis">
            Co jste dělali, co se stalo a&nbsp;co jste čekali. Pokud se objevila chybová hláška, opište její text.
          </small>
        </label>

        <label className="defect-field">
          <span>Koho se to týká *</span>
          <input
            name="koho_se_tyka"
            placeholder="Např. všichni uživatelé, jen správci"
            required
            type="text"
          />
        </label>

        <div className="defect-field" role="radiogroup" aria-labelledby="label-postup" aria-required="true">
          <span id="label-postup">Existuje náhradní postup? *</span>
          <div className="defect-choices defect-choices-inline">
            {(Object.keys(workaroundLabels) as Workaround[]).map((value, index) => (
              <label className={`defect-choice${workaround === value ? " is-selected" : ""}`} key={value}>
                <input
                  checked={workaround === value}
                  name="nahradni_postup"
                  onChange={() => setWorkaround(value)}
                  required={index === 0}
                  type="radio"
                  value={value}
                />
                <span>
                  <strong>{workaroundLabels[value]}</strong>
                </span>
              </label>
            ))}
          </div>
        </div>

        {workaround === "ano" ? (
          <label className="defect-field">
            <span>Jaký náhradní postup?</span>
            <input name="jaky_nahradni_postup" type="text" />
          </label>
        ) : null}
      </fieldset>

      <fieldset>
        <legend>Upřesnění</legend>
        <p className="defect-legend-note">Nepovinné, ale pomůže vadu rychleji najít.</p>

        <label className="defect-field">
          <span>Kdy se vada objevila</span>
          <input max={nowLocal} name="kdy_se_objevila" type="datetime-local" />
        </label>

        <label className="defect-field">
          <span>Kroky k&nbsp;zopakování</span>
          <textarea
            name="kroky_k_zopakovani"
            placeholder={"1. Přihlásit se jako…\n2. Otevřít…\n3. Kliknout na…"}
            rows={4}
          />
        </label>

        <label className="defect-field">
          <span>Snímek obrazovky</span>
          <input
            accept={SCREENSHOT_TYPES.join(",")}
            aria-describedby="hint-snimek"
            aria-invalid={fileError ? true : undefined}
            name="snimek"
            onChange={onFileChange}
            type="file"
          />
          <small id="hint-snimek">
            PNG, JPG nebo WebP do 5&nbsp;MB. Jen bez osobních údajů: jména, e-maily a&nbsp;čísla studentů před přiložením
            začerněte.
          </small>
          {fileError ? <small className="defect-field-error">{fileError}</small> : null}
        </label>
      </fieldset>

      <fieldset>
        <legend>Kontakt</legend>

        <div className="defect-row">
          <label className="defect-field">
            <span>Kontaktní e-mail *</span>
            <input autoComplete="email" name="email" required type="email" />
          </label>

          <label className="defect-field">
            <span>Telefon</span>
            <input aria-describedby="hint-telefon" autoComplete="tel" name="telefon" type="tel" />
            <small id="hint-telefon">Pro rychlé doptání u&nbsp;kritické vady.</small>
          </label>
        </div>
      </fieldset>

      <p className="defect-warning">
        <strong>Neposílejte hesla, údaje studentů ani platební údaje.</strong> Nepatří do formuláře ani na snímek.
      </p>

      {error ? (
        <p className="defect-error" role="alert">
          {error.message}{" "}
          <a href={error.mailto}>Otevřít hlášení v&nbsp;e-mailu</a>
          {severity === "kriticka" ? (
            <>
              {" "}
              nebo volejte <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>
            </>
          ) : null}
          .
        </p>
      ) : null}

      <button className="button button-primary" disabled={pending} type="submit">
        {pending ? "Odesílám…" : "Odeslat hlášení"}
      </button>
    </form>
  );
}
