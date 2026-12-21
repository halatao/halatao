import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Ostrava";

export const metadata = pageMetadata("Ostrava");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Ostrava" />
    </>
  );
}
