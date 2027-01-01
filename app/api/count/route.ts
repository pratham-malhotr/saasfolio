import { readBody } from "@/lib/server/http";
import { countVisit } from "@/lib/server/visit-counts";

/** Adds one to a daily total. Nothing about the visitor is stored. */
export async function POST(request: Request) {
  try {
    const { event, subject } = await readBody(request, 500);
    if (event === "page_view" || event === "code_copy") countVisit(event, subject, request.headers.get("user-agent"));
  } catch { /* counting never fails a page */ }
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}
