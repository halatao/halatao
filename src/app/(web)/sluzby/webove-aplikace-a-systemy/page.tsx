import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Sluzba-systemy";

export const metadata = pageMetadata("Sluzba-systemy");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Sluzba-systemy" />
    </>
  );
}
