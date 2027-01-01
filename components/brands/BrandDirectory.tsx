"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import type { BrandDirectoryEntry } from "@/lib/brand-directory";
import { BrandAvatar } from "@/components/brand/BrandAvatar";
import { CATEGORIES } from "@/lib/catalog-categories";
import { LISTING_BATCH, byBrandName, listingFromRow, matchesBrand, type ListingRow } from "@/lib/brand-directory-filter";

const alphabet = ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

// Brands with a SaaSFolio page arrive with the HTML; the full set of official-website
// listings is fetched once per page view, the first time a visitor needs it.
// A failed load is forgotten so the next interaction retries.
let pendingListings: Promise<BrandDirectoryEntry[]> | null = null;
function loadListings() {
  pendingListings ??= fetch("/brand-directory.json").then(response => {
    if (!response.ok) throw new Error(`Brand directory returned ${response.status}`);
    return response.json() as Promise<{ listings: ListingRow[] }>;
  }).then(data => data.listings.map(listingFromRow))
    .catch(error => { pendingListings = null; throw error; });
  return pendingListings;
}
const byName = (left: BrandDirectoryEntry, right: BrandDirectoryEntry) => byBrandName.compare(left.name, right.name);

function BrandCard({ brand }: { brand: BrandDirectoryEntry }) {
  const profile = brand.hasGuide ? `/discounts/${brand.slug}` : `/tools/${brand.slug}`;
  const offerStatus = brand.codeCount
    ? `${brand.codeCount} recorded coupon ${brand.codeCount === 1 ? "code" : "codes"}`
    : brand.hasFreeOption ? "Free plan or trial recorded · check terms"
      : brand.hasOffer ? "Sourced offer recorded · check eligibility" : "No current coupon recorded";
  return (
    <li data-brand={brand.slug} data-sponsored={brand.sponsored || undefined} className="brand-card motion-card">
      <div className="brand-card-top">
        <BrandAvatar name={brand.name} slug={brand.slug} category={brand.categorySlug} />
        {brand.sponsored && <span className="brand-sponsor-label">Sponsored</span>}
      </div>
      <h3>
        {brand.submitted || brand.listed
          ? <a href={brand.website} rel={brand.sponsored ? "sponsored nofollow" : brand.submitted ? "ugc nofollow" : "nofollow noopener"}>{brand.name} <ArrowUpRight size={16} aria-hidden="true" /></a>
          : <Link href={profile}>{brand.name} <ArrowUpRight size={16} aria-hidden="true" /></Link>}
      </h3>
      <p className="brand-card-meta">{brand.pricingModel ? `${brand.category} · ${brand.pricingModel}` : brand.category}</p>
      <p className="brand-card-description line-clamp-3">{brand.description}</p>
      <div className="brand-card-bottom">
        <p>{brand.submitted ? "Brand-submitted information" : brand.listed ? "Description from the official website" : offerStatus}</p>
        {!brand.submitted && brand.hasGuide && <Link prefetch={false} href={`/discounts/${brand.slug}`} className="brand-text-link">{brand.name} discounts & coupon guide <ArrowUpRight size={14} aria-hidden="true" /></Link>}
      </div>
    </li>
  );
}

export function BrandDirectory({ brands: initialBrands, total, listingCount, initialQuery = "", initialCategory = "all" }: { brands: BrandDirectoryEntry[]; total: number; listingCount: number; initialQuery?: string; initialCategory?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(CATEGORIES.some(item => item.slug === initialCategory) ? initialCategory : "all");
  const [letter, setLetter] = useState("all");
  const [kind, setKind] = useState("all");
  const [listingLimit, setListingLimit] = useState(LISTING_BATCH);
  const [listings, setListings] = useState<BrandDirectoryEntry[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const complete = listings !== null || initialBrands.filter(brand => brand.listed).length >= listingCount;
  // Listings never carry codes, free plans or guides, so those filters need only the initial brands.
  const needsListings = !complete && kind === "all" && (query.trim() !== "" || category !== initialCategory || letter !== "all" || listingLimit > LISTING_BATCH || initialQuery !== "" || initialCategory !== "all");
  useEffect(() => {
    if (!needsListings || loadFailed) return;
    let current = true;
    loadListings().then(rows => { if (current) setListings(rows); }, () => { if (current) setLoadFailed(true); });
    return () => { current = false; };
  }, [needsListings, loadFailed]);
  const brands = useMemo(() => {
    if (!listings) return initialBrands;
    const known = new Set(initialBrands.map(brand => brand.slug));
    return [...initialBrands, ...listings.filter(brand => !known.has(brand.slug))].sort(byName);
  }, [initialBrands, listings]);
  const visible = useMemo(() => brands.filter(brand => matchesBrand(brand, { query, category, letter, kind })), [brands, query, category, letter, kind]);
  const { shown, hiddenListings } = useMemo(() => {
    // One limit for every kind of brand keeps the page light; filters and "Show more" reach the rest.
    // A chosen filter shows all of its SaaSFolio profiles at once.
    const filtered = query.trim() !== "" || category !== "all" || letter !== "all" || kind !== "all";
    let cards = 0;
    const shown = visible.filter(brand => brand.sponsored || filtered && !brand.listed || cards++ < listingLimit);
    return { shown, hiddenListings: visible.length - shown.length };
  }, [visible, listingLimit, query, category, letter, kind]);
  const sponsored = shown.filter(brand => brand.sponsored);

  return (
    <div className="brand-directory">
      <div className="brand-filters">
        <label htmlFor="brand-search" className="brand-filter-search">
          <span>Find a brand</span>
          <span className="brand-search">
            <Search size={18} aria-hidden="true" />
            <input id="brand-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Name, category, or keyword" />
          </span>
        </label>
        <label htmlFor="directory-category">
          <span>Category</span>
          <select id="directory-category" value={category} onChange={event => setCategory(event.target.value)}>
            <option value="all">All categories</option>
            {CATEGORIES.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
          </select>
        </label>
        <label htmlFor="brand-kind">
          <span>Availability</span>
          <select id="brand-kind" value={kind} onChange={event => setKind(event.target.value)}>
            <option value="all">All listed brands</option>
            <option value="codes">Recorded coupon codes</option>
            <option value="free">Free plans or trials</option>
            <option value="guides">Brand savings guides</option>
          </select>
        </label>
      </div>

      <div role="group" aria-label="Filter brands by first letter" className="brand-alphabet">
        {["all", ...alphabet].map(value => <button key={value} type="button" aria-pressed={letter === value} aria-controls="brand-directory-results" onClick={() => setLetter(value)}>{value === "all" ? "All letters" : value}</button>)}
      </div>
      <div className="brand-result-meta">
        <p role="status">{needsListings && !loadFailed ? <>Showing <strong>{shown.length}</strong> brands, loading the full directory…</> : <>Showing <strong>{shown.length}</strong> of {visible.length === brands.length ? (complete ? brands.length : total) : `${visible.length} matching`} brands</>}</p>
        {loadFailed && <button type="button" className="brand-text-link" onClick={() => setLoadFailed(false)}>The full directory could not load. Retry</button>}
        {(query || category !== "all" || letter !== "all" || kind !== "all") && <button type="button" className="brand-text-link" onClick={() => { setQuery(""); setCategory("all"); setLetter("all"); setKind("all"); }}>Clear filters</button>}
      </div>

      <div id="brand-directory-results">
        {sponsored.length > 0 && <section aria-labelledby="sponsored-brands" className="brand-group brand-sponsored">
          <h2 id="sponsored-brands">Sponsored brands</h2>
          <ul className="brand-grid">{sponsored.map(brand => <BrandCard key={brand.slug} brand={brand} />)}</ul>
        </section>}
        {alphabet.map(initial => {
          const group = shown.filter(brand => !brand.sponsored && brand.letter === initial);
          if (!group.length) return null;
          const heading = `letter-${initial === "#" ? "numbers" : initial}`;
          return <section key={initial} aria-labelledby={heading} className="brand-group">
            <h2 id={heading}>{initial === "#" ? "Numbers & symbols" : initial}</h2>
            <ul className="brand-grid">{group.map(brand => <BrandCard key={brand.slug} brand={brand} />)}</ul>
          </section>;
        })}
        {(hiddenListings > 0 || !complete && kind === "all") && <button type="button" className="market-button market-button-secondary" onClick={() => setListingLimit(limit => limit + LISTING_BATCH * 3)}>{complete ? `Show ${Math.min(hiddenListings, LISTING_BATCH * 3)} more brands` : "Show more brands"}</button>}
        {!visible.length && !needsListings && <p className="brand-empty">No brands match these filters. Try a different keyword, clear the filters, or <Link href="/submit">suggest a brand</Link>.</p>}
      </div>
    </div>
  );
}
