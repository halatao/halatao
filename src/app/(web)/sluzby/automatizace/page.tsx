import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Sluzba-automatizace";

export const metadata = pageMetadata("Sluzba-automatizace");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Sluzba-automatizace" />
    </>
  );
}
