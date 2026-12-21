import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Reference-pripravim";

export const metadata = pageMetadata("Reference-pripravim");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Reference-pripravim" />
    </>
  );
}
