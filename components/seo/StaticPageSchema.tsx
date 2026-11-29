import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";

// WebPage + Home › page breadcrumb for single-level pages (about, policies, contact).
export function StaticPageSchema({ name, description, path, type }: { name: string; description: string; path: string; type?: string }) {
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": [webPageSchema(name, description, path, type), breadcrumbSchema([{ name, path }])] }} />;
}
