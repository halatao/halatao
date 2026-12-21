import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Kontakt";

export const metadata = pageMetadata("Kontakt");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Kontakt" />
    </>
  );
}
