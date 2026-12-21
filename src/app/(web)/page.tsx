import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Main";

export const metadata = pageMetadata("Main");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Main" />
    </>
  );
}
