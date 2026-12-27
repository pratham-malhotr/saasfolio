import { factsFor, lookUp, staysOnFacts } from "@/lib/chat/assistant";
import { askGroq } from "@/lib/chat/groq";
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
    const { rephrase, ...answer } = lookUp(message, previous);
    // Over a limit, visitors still get the catalog answer; only the rephrasing stops.
    const visitor = visitorKey(request);
    const allowed = rephrase && (!visitor || checkRateLimit(`chat:${visitor}`, 10, 60).success) && checkRateLimit("chat:site", 25, 60).success;
    let reply = answer.reply;
    if (allowed) {
      const facts = factsFor(answer);
      const written = await askGroq(message, facts, turns(data.history));
      if (written && staysOnFacts(written, `${facts}\n${message}`)) reply = written;
    }
    return json({ ...answer, reply } satisfies ChatAnswer);
  } catch (error) { return failure(error); }
}
