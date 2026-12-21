import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Pruvodce-prevzeti";

export const metadata = pageMetadata("Pruvodce-prevzeti");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Pruvodce-prevzeti" />
    </>
  );
}
