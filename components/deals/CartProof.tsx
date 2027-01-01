import Image from "next/image";
import proofs from "@/lib/data/cart-proofs.json";
import { currentCartTest } from "@/lib/offer-links";
import type { SaaSDeal } from "@/lib/types";

type Proof = { code: string; src: string; width: number; height: number; date: string };
const longDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** The order box from our own guest cart, shown only beside the code it proves and only while the test is recent. */
export function CartProof({ deal }: { deal: Pick<SaaSDeal, "slug" | "toolName" | "code" | "cartTest"> }) {
  const proof = (proofs as Record<string, Proof>)[deal.slug];
  const test = currentCartTest(deal);
  if (!proof || !test || proof.code !== deal.code || proof.date !== test.date) return null;
  return <figure className="space-y-2">
    <Image src={proof.src} width={proof.width} height={proof.height} sizes="(min-width: 768px) 480px, 90vw"
      alt={`${deal.toolName} cart with code ${deal.code}: the total falls from ${(test.cartTotals || [test.before])[0]} to ${(test.cartTotals || [test.before, test.after])[1]}`}
      className="h-auto w-full rounded-lg border border-white/10 bg-white" />
    <figcaption className="text-xs leading-relaxed text-zinc-500">Photo of our guest cart, <time dateTime={proof.date}>{longDate.format(Date.parse(`${proof.date}T00:00:00Z`))}</time>. We did not pay. Tax and currency can differ in your country.</figcaption>
  </figure>;
}
