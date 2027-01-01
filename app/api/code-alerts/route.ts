import { email, failure, json, readBody, text } from "@/lib/server/http";
import { canTellVisitorsApart, enforceLimit } from "@/lib/server/supabase";
import { answerCodeAlert, requestCodeAlert } from "@/lib/server/code-alerts";

export async function POST(request: Request) {
  try {
    const data = await readBody(request, 4000);
    if (data.companyWebsite) return json({ error: "Please try again." }, 400);
    const shared = !canTellVisitorsApart(request);
    if (data.id !== undefined) {
      await enforceLimit(request, "code-alert-answer", shared ? 200 : 20, 3600);
      return json(await answerCodeAlert(text(data, "id", 36, 36).toLowerCase(), text(data, "token", 64, 64).toLowerCase(), text(data, "action", 4, 10)));
    }
    const address = email(data), slug = text(data, "brand", 1, 120);
    await enforceLimit(request, "code-alert", shared ? 60 : 6, 3600);
    await requestCodeAlert(address, slug);
    return json({ ok: true }, 202);
  } catch (error) { return failure(error); }
}
