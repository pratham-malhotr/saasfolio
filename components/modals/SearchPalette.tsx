"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useDialog } from "@/components/modals/useDialog";
import { SearchLoading } from "@/components/modals/SearchLoading";
import type { SearchIndex } from "@/lib/search-catalog-types";

type Palette = typeof import("@/components/modals/CommandPalette").CommandPalette;

// One request per page view, shared by every later open. A failed load is
// forgotten so the next open retries.
let pending: Promise<[Palette, SearchIndex]> | null = null;
function loadSearch() {
  pending ??= Promise.all([
    import("@/components/modals/CommandPalette").then(module => module.CommandPalette),
    fetch("/search-index.json").then(response => {
      if (!response.ok) throw new Error(`Search index returned ${response.status}`);
      return response.json() as Promise<SearchIndex>;
    }),
  ]).catch(error => { pending = null; throw error; });
  return pending;
}

function SearchUnavailable({ onClose, onRetry }: { onClose: () => void; onRetry: () => void }) {
  const ref = useDialog(true, onClose);
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/80 px-4 pt-[15vh]" onClick={onClose}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Search SaaSFolio" tabIndex={-1} className="flex w-full max-w-2xl items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#0D0D10] p-6 text-zinc-300" onClick={event => event.stopPropagation()}>
        <p role="alert">Search could not load. Check your connection and try again.</p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onRetry} className="min-h-11 rounded-lg border border-[#C6FF3D]/40 px-4 text-sm text-[#C6FF3D]">Retry</button>
          <button type="button" onClick={onClose} aria-label="Close search" className="p-2"><X className="h-5 w-5" /></button>
        </div>
      </div>
    </div>
  );
}

export function SearchPalette({ onClose }: { onClose: () => void }) {
  const [loaded, setLoaded] = useState<{ Palette: Palette; index: SearchIndex } | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    loadSearch().then(
      ([Palette, index]) => { if (active) setLoaded({ Palette, index }); },
      () => { if (active) setFailed(true); },
    );
    return () => { active = false; };
  }, [attempt]);

  if (loaded) return <loaded.Palette isOpen onClose={onClose} discountBrands={loaded.index.discountBrands} searchCatalog={loaded.index.catalog} />;
  if (failed) return <SearchUnavailable onClose={onClose} onRetry={() => { setFailed(false); setAttempt(value => value + 1); }} />;
  return <SearchLoading />;
}
