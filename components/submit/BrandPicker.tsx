"use client";

import { useId, useMemo, useRef, useState } from "react";
import { Check } from "lucide-react";
import { searchDiscountBrands } from "@/lib/discount-search";

export type BrandOption = { slug: string; name: string; aliases?: string[] };

const MAX_RESULTS = 8;

/** Searchable brand combobox (WAI-ARIA list autocomplete with manual selection). */
export function BrandPicker({ id, brands, value, onChange, invalid, describedBy, className }: {
  id: string; brands: BrandOption[]; value?: BrandOption; onChange: (brand: BrandOption | undefined) => void;
  invalid?: boolean; describedBy?: string; className: string;
}) {
  const listId = useId();
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState(value?.name || "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const entries = useMemo(() => brands.map(brand => ({ slug: brand.slug, name: brand.name, aliases: brand.aliases || [], category: "", summary: "", couponCount: 0 })), [brands]);
  // With a brand already chosen, reopening the list offers every brand again.
  const matches = useMemo(() => searchDiscountBrands(entries, value ? "" : query, MAX_RESULTS), [entries, query, value]);
  const expanded = open && matches.length > 0;

  function choose(brand: { slug: string }) {
    const option = brands.find(item => item.slug === brand.slug);
    if (!option) return;
    onChange(option); setQuery(option.name); setOpen(false);
  }
  function move(index: number) {
    const next = (index + matches.length) % matches.length;
    setActive(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest" });
  }
  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!matches.length) return;
      event.preventDefault();
      if (!expanded) { setOpen(true); setActive(event.key === "ArrowDown" ? 0 : matches.length - 1); }
      else move(active + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter" && expanded) {
      event.preventDefault();
      choose(matches[active] || matches[0]);
    } else if (event.key === "Escape" && expanded) {
      event.preventDefault();
      setOpen(false);
    }
  }
  function onBlur() {
    setOpen(false);
    // Typing the full name and moving on counts as choosing it.
    const exact = !value && brands.find(brand => brand.name.toLowerCase() === query.trim().toLowerCase());
    if (exact) choose(exact);
  }

  return <div className="relative">
    <input id={id} type="text" role="combobox" autoComplete="off" spellCheck={false} required value={query}
      aria-autocomplete="list" aria-expanded={expanded} aria-controls={listId} aria-invalid={invalid || undefined} aria-describedby={describedBy}
      aria-activedescendant={expanded ? `${listId}-${active}` : undefined}
      placeholder="Start typing a brand name" className={className}
      onChange={event => { setQuery(event.target.value); setActive(0); setOpen(true); if (value) onChange(undefined); }}
      onFocus={event => event.target.select()} onClick={() => setOpen(true)} onKeyDown={onKeyDown} onBlur={onBlur} />
    <ul ref={list} id={listId} role="listbox" aria-label="Matching brands" hidden={!expanded} className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-xl border border-white/15 bg-[#0d0e11] p-1 shadow-2xl">
      {matches.map((brand, index) => <li key={brand.slug} id={`${listId}-${index}`} role="option" aria-selected={index === active}
        // Keep focus in the input so blur does not close the list before the click.
        onMouseDown={event => event.preventDefault()} onMouseEnter={() => setActive(index)} onClick={() => choose(brand)}
        className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm ${index === active ? "bg-[#C6FF3D]/10 text-white" : "text-zinc-300"}`}>
        <span className="min-w-0 break-words font-semibold">{brand.name}</span>
        {value?.slug === brand.slug && <Check className="h-4 w-4 shrink-0 text-[#C6FF3D]" aria-hidden="true" />}
      </li>)}
    </ul>
    <p role="status" className="sr-only">{open && !value && query.trim() ? matches.length ? `${matches.length} matching ${matches.length === 1 ? "brand" : "brands"}` : "No matching brand" : ""}</p>
    {open && query.trim() && !value && !matches.length && <p className="mt-2 text-xs text-zinc-400">No listed brand matches. Codes can only be shared for brands in the SaaSFolio directory.</p>}
  </div>;
}
