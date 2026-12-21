import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Sluzba-prevzeti";

export const metadata = pageMetadata("Sluzba-prevzeti");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Sluzba-prevzeti" />
    </>
  );
}
