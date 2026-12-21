import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Pruvodce-kolik-stoji-web";

export const metadata = pageMetadata("Pruvodce-kolik-stoji-web");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Pruvodce-kolik-stoji-web" />
    </>
  );
}
