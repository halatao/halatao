import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Pruvodce-poptavky";

export const metadata = pageMetadata("Pruvodce-poptavky");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Pruvodce-poptavky" />
    </>
  );
}
