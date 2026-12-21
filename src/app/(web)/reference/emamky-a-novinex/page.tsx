import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/Reference-emamky";

export const metadata = pageMetadata("Reference-emamky");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="Reference-emamky" />
    </>
  );
}
