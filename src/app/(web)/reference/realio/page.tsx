import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Reference-realio";

export const metadata = pageMetadata("Reference-realio");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Reference-realio" />
    </>
  );
}
