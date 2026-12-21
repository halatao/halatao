import { JsonLd } from "@/web/JsonLd";
import { pageMetadata } from "@/web/meta";
import Page from "@/web/O-mne";

export const metadata = pageMetadata("O-mne");

export default function Route() {
  return (
    <>
      <Page />
      <JsonLd name="O-mne" />
    </>
  );
}
