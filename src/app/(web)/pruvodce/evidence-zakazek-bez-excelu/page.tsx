import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Pruvodce-evidence-zakazek";

export const metadata = pageMetadata("Pruvodce-evidence-zakazek");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Pruvodce-evidence-zakazek" />
    </>
  );
}
