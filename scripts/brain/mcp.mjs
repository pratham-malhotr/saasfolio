// Lets Claude Code and other AI tools ask the code brain directly (Model Context Protocol
// over standard input and output). It only reads this project; it cannot change files.
import { createInterface } from "node:readline";
import { loadGraph } from "./graph.mjs";
import { report, runChecks } from "./checks.mjs";
import { changes, context, flow, impact, indexGraph, label, overview, search, trace } from "./query.mjs";

const part = { type: "string", description: "A function name, file path, page address (/discounts/[slug]), API address (POST /api/inquiries), table, setting or job" };
const tools = {
  brain_overview: ["Size of the project graph and its most connected parts.", {}, [], brain => overview(brain)],
  brain_find: ["Find code, pages, API addresses, tables, settings or jobs by words.", { text: { type: "string" } }, ["text"], (brain, { text }) => search(brain, text).map(({ node }) => `${node.id}\n    ${label(node)}`).join("\n") || "Nothing found."],
  brain_context: ["What one part depends on and everything that uses it.", { part }, ["part"], (brain, args) => context(brain, args.part)],
  brain_impact: ["Use before changing shared code: pages, API addresses, jobs and tests a change could affect.", { part }, ["part"], (brain, args) => impact(brain, args.part)],
  brain_trace: ["How one part reaches another, step by step.", { from: part, to: part }, ["from", "to"], (brain, args) => trace(brain, args.from, args.to)],
  brain_flow: ["Follow one page, API address or job to the data, services and settings it touches.", { start: part }, ["start"], (brain, args) => flow(brain, args.start)],
  brain_changes: ["What the current uncommitted work, or everything since a branch, could affect.", { base: { type: "string", description: "Optional branch or commit, for example origin/main" } }, [], (brain, args) => changes(brain, args.base)],
  brain_check: ["Look for broken links, missing APIs, tables, files and commands, unsafe imports and unused files.", {}, [], brain => report(runChecks(brain), brain.graph)],
};

const send = message => process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
function answer({ method, params = {} }) {
  if (method === "initialize") return { protocolVersion: params.protocolVersion || "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "saasfolio-brain", version: "1.0.0" } };
  if (method === "ping") return {};
  if (method === "tools/list") return { tools: Object.entries(tools).map(([name, [description, properties, required]]) => ({ name, description, inputSchema: { type: "object", properties, required }, annotations: { readOnlyHint: true } })) };
  if (method === "tools/call") {
    if (!Object.hasOwn(tools, params.name)) throw Object.assign(new Error(`Unknown tool ${params.name}`), { code: -32602 });
    const [, , required, run] = tools[params.name], args = params.arguments || {};
    try {
      for (const name of required) if (typeof args[name] !== "string" || !args[name].trim()) throw new Error(`"${name}" is required.`);
      return { content: [{ type: "text", text: run(indexGraph(loadGraph()), args) }] };
    } catch (error) { return { isError: true, content: [{ type: "text", text: error.message }] }; }
  }
  throw Object.assign(new Error(`Unknown method ${method}`), { code: -32601 });
}
createInterface({ input: process.stdin }).on("line", line => {
  if (!line.trim()) return;
  let request;
  try { request = JSON.parse(line); } catch { return send({ id: null, error: { code: -32700, message: "Not valid JSON" } }); }
  if (request.id === undefined) return;
  try { send({ id: request.id, result: answer(request) }); } catch (error) { send({ id: request.id, error: { code: error.code || -32603, message: error.message } }); }
});
