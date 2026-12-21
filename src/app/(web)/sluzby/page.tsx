import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Sluzby";

export const metadata = pageMetadata("Sluzby");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Sluzby" />
    </>
  );
}
