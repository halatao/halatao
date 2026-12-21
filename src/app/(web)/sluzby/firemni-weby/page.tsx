import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Sluzba-weby";

export const metadata = pageMetadata("Sluzba-weby");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Sluzba-weby" />
    </>
  );
}
