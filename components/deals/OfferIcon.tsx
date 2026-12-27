/** Icons repeated on every offer card. One cached file (public/offer-icons.svg, Lucide shapes)
 *  instead of the same paths written hundreds of times into the long offer lists. */
export function OfferIcon({ name, size = 16 }: { name: "arrow-up-right" | "badge-check" | "file-check" | "tag" | "copy"; size?: number }) {
  return <svg width={size} height={size} aria-hidden="true"><use href={`/offer-icons.svg#${name}`} /></svg>;
}
