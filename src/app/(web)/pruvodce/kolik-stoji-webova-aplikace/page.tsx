import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Pruvodce-kolik-stoji-aplikace";

export const metadata = pageMetadata("Pruvodce-kolik-stoji-aplikace");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Pruvodce-kolik-stoji-aplikace" />
    </>
  );
}
