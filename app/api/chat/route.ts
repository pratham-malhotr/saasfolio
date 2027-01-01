import { answerNeeds, factsFor, lookUp, staysOnFacts } from "@/lib/chat/assistant";
import { askGroq, understand } from "@/lib/chat/groq";
import { MAX_MESSAGE, type ChatAnswer, type ChatTurn } from "@/lib/chat/types";
import { checkRateLimit } from "@/lib/rate-limiter";
import { failure, json, readBody, text } from "@/lib/server/http";
import { visitorKey } from "@/lib/server/supabase";

function turns(value: unknown): ChatTurn[] {
  if (!Array.isArray(value)) return [];
  return value.slice(-6).flatMap(item => {
    const turn = item as { role?: unknown; content?: unknown } | null;
    if (!turn || (turn.role !== "user" && turn.role !== "assistant") || typeof turn.content !== "string") return [];
    return [{ role: turn.role, content: turn.content.slice(0, 600) } satisfies ChatTurn];
  });
}

export async function POST(request: Request) {
  try {
    const data = await readBody(request, 12_000);
    const message = text(data, "message", 1, MAX_MESSAGE);
    const previous = Array.isArray(data.brands) ? data.brands.filter((slug): slug is string => typeof slug === "string" && /^[a-z0-9-]{1,80}$/.test(slug)).slice(0, 4) : [];
    // On a brand's page, "is there a code?" is about that brand.
    const page = typeof data.page === "string" && /^[a-z0-9-]{1,80}$/.test(data.page) ? data.page : undefined;
    let found = lookUp(message, previous.length ? previous : page ? [page] : []);
    // Over a limit, visitors still get the catalog answer; only the rephrasing stops.
    const visitor = visitorKey(request);
    const mayAsk = () => (!visitor || checkRateLimit(`chat:${visitor}`, 10, 60).success) && checkRateLimit("chat:site", 25, 60).success;
    if (found.unclear && mayAsk()) {
      const reading = await understand(message);
      found = reading && answerNeeds(reading) || found;
    }
    const { rephrase, unclear, ...answer } = found;
    void unclear;
    if (!rephrase || !mayAsk()) return json(answer satisfies ChatAnswer);
    const facts = factsFor(answer), history = turns(data.history);
    // The checked cards go out at once; the worded answer follows on a second line.
    const encoder = new TextEncoder();
    const body = new ReadableStream({
      async start(controller) {
        controller.enqueue(encoder.encode(`${JSON.stringify({ ...answer, more: true })}\n`));
        const written = await askGroq(message, facts, history).catch(() => undefined);
        try {
          if (written && staysOnFacts(written, `${facts}\n${answer.reply}\n${message}`)) controller.enqueue(encoder.encode(`${JSON.stringify({ reply: written })}\n`));
          controller.close();
        } catch { /* the visitor closed the chat */ }
      },
    });
    return new Response(body, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "private, no-store, no-transform", "X-Accel-Buffering": "no", "X-Robots-Tag": "noindex, nofollow" } });
  } catch (error) { return failure(error); }
}
