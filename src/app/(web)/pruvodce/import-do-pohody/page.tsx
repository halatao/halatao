import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Pruvodce-pohoda";

export const metadata = pageMetadata("Pruvodce-pohoda");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Pruvodce-pohoda" />
    </>
  );
}
