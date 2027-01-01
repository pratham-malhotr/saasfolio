import { OWNERS_BRIEF_URL } from "@/lib/data/authors";

/** The editor's own newsletter. A plain link, so no address is collected here. */
export function NewsletterNote() {
  return <aside className="rounded-2xl border border-[#C6FF3D]/25 bg-[#09090C] p-6 space-y-3" data-newsletter-note="">
    <h2 className="font-display text-xl font-bold text-white">More from Pratham: The Owner&apos;s Brief</h2>
    <p className="text-sm leading-relaxed text-zinc-400">A free newsletter for small business owners, written by the editor of SaaSFolio and published on beehiiv.</p>
    <a href={OWNERS_BRIEF_URL} target="_blank" rel="noopener" className="inline-block text-sm font-semibold text-[#C6FF3D] underline underline-offset-4">Read it and subscribe ↗</a>
  </aside>;
}
