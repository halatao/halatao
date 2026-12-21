import type { PageName } from "./meta";
import { pageGraph } from "./schema";

/** Structured data for one page of the new site. "<" is escaped so the JSON cannot close the script tag. */
export function JsonLd({ name }: { name: PageName }) {
  const json = JSON.stringify(pageGraph(name)).replace(/</g, "\\u003c");
  return <script dangerouslySetInnerHTML={{ __html: json }} type="application/ld+json" />;
}
