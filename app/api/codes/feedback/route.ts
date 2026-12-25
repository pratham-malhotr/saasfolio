import { listedCode, recordCodeFeedback } from "@/lib/server/code-feedback";
import { failure, HttpError, json, readBody, text } from "@/lib/server/http";
import { canTellVisitorsApart, enforceLimit } from "@/lib/server/supabase";

export async function POST(request: Request) {
  try {
    const body = await readBody(request, 1000);
    const toolSlug = text(body, "toolSlug", 1, 120), code = text(body, "code", 1, 100);
    if (typeof body.worked !== "boolean") throw new HttpError(400, "Say whether the code worked.");
    await enforceLimit(request, "code-feedback", 30, 600);
    const listed = await listedCode(toolSlug, code);
    // One answer for an unknown brand and for a code that is not listed.
    if (!listed) throw new HttpError(404, "This code is not listed on SaaSFolio.");
    // One report per code, visitor and day. Only a keyed hash of the address is stored.
    if (canTellVisitorsApart(request)) await enforceLimit(request, `code-feedback:${listed.toolSlug}:${listed.code.toLowerCase()}`, 1, 86400);
    await recordCodeFeedback(listed.toolSlug, listed.code, body.worked);
    return json({ ok: true });
  } catch (error) { return failure(error); }
}
