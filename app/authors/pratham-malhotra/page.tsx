import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema, editorId } from "@/lib/structured-data";
import { EDITOR, EDITOR_PATH } from "@/lib/data/authors";
import { DETAILED_ARTICLES } from "@/lib/data/articles-data";
import { getIndexableDiscountBrands } from "@/lib/brand-discounts";

const description = `${EDITOR.name} is the founder and editor of SaaSFolio, responsible for its software discount guides, pricing comparisons and corrections.`;

export const metadata: Metadata = pageMetadata({
  title: `${EDITOR.name}, Founder & Editor of SaaSFolio`,
  description,
  path: EDITOR_PATH,
});
export const revalidate = 3600;

const responsibilities = [
  { title: "What gets published", text: "Brand guides are published only with original buying guidance and identifiable sources. A generated catalog record or an automatically fetched offer does not qualify a page." },
  { title: "Sources and dates", text: "Each guide cites the provider's official pricing or program page and shows when it was reviewed. Offers leave the catalog when their source check is older than 14 days or a published expiry passes." },
  { title: "Corrections", text: "Reports of a wrong price, expired offer or broken code go to the editor through the contact page and are corrected or removed after checking the source." },
];

export default function EditorPage() {
  const latest = [...DETAILED_ARTICLES].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)).slice(0, 8);
  const guides = getIndexableDiscountBrands();
  return <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 space-y-12">
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [
      { ...webPageSchema(`${EDITOR.name}, Founder & Editor of SaaSFolio`, description, EDITOR_PATH, "ProfilePage"), mainEntity: { "@id": editorId } },
      breadcrumbSchema([{ name: "About", path: "/about" }, { name: EDITOR.name, path: EDITOR_PATH }]),
    ] }} />
    <header className="max-w-3xl space-y-5">
      <p className="font-mono text-xs uppercase tracking-widest text-[#C6FF3D]">{EDITOR.role}</p>
      <h1 className="font-display font-bold text-4xl sm:text-6xl text-white">{EDITOR.name}</h1>
      <p className="text-lg text-zinc-300 leading-relaxed">{EDITOR.bio}</p>
      <ul className="flex flex-wrap gap-4 text-sm">
        {EDITOR.sameAs.map(url => <li key={url}><a href={url} rel="me noopener" target="_blank" className="text-[#C6FF3D] underline">{url.replace(/^https:\/\//, "")} ↗</a></li>)}
        <li><Link href="/contact" className="text-[#C6FF3D] underline">Contact the editor</Link></li>
      </ul>
    </header>

    <section className="space-y-6">
      <h2 className="font-display text-3xl font-bold text-white">What the editor is responsible for</h2>
      <div className="grid md:grid-cols-3 gap-5">{responsibilities.map(item => <div key={item.title} className="rounded-2xl border border-white/10 p-6 bg-[#09090C] space-y-3">
        <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
        <p className="text-sm text-zinc-400 leading-relaxed">{item.text}</p>
      </div>)}</div>
      <p className="text-zinc-400">The full rules are in the <Link href="/editorial-policy" className="text-[#C6FF3D] underline">editorial policy</Link> and the <Link href="/affiliate-disclosure" className="text-[#C6FF3D] underline">affiliate disclosure</Link>.</p>
    </section>

    <section className="space-y-4">
      <h2 className="font-display text-3xl font-bold text-white">Recently updated guides</h2>
      <ul className="grid sm:grid-cols-2 gap-3">{latest.map(article => <li key={article.slug}>
        <Link href={`/articles/${article.slug}`} className="block rounded-xl border border-white/10 px-4 py-4 hover:border-[#C6FF3D]/40">
          <span className="block font-semibold text-white">{article.title}</span>
          <span className="block text-xs text-zinc-500 mt-1">Updated <time dateTime={article.updatedAt}>{article.updatedAt}</time></span>
        </Link>
      </li>)}</ul>
      <p className="text-zinc-400"><Link href="/articles" className="text-[#C6FF3D] underline">All {DETAILED_ARTICLES.length} buying guides and comparisons</Link> · <Link href="/discounts" className="text-[#C6FF3D] underline">{guides.length} brand discount guides</Link></p>
    </section>
  </article>;
}
