import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Reference";

export const metadata = pageMetadata("Reference");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Reference" />
    </>
  );
}
