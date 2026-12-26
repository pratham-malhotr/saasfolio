// Questions the code brain can answer. Every answer is plain text, for people and for AI tools.
import { execFileSync } from "node:child_process";
import { ROOT, areaOf } from "./graph.mjs";

const DEPENDS = new Set(["calls", "uses", "renders", "reads", "queries", "requests", "starts", "loads", "runs", "contacts", "imports"]);
const FLOW = new Set(["starts", "calls", "uses", "renders", "requests", "queries", "contacts", "reads", "runs", "loads"]);
const ENTRY = new Set(["page", "endpoint", "scheduled job", "command"]);

export function indexGraph(graph) {
  const nodes = new Map(graph.nodes.map(node => [node.id, node])), out = new Map(), into = new Map();
  for (const edge of graph.edges) {
    (out.get(edge.from) || out.set(edge.from, []).get(edge.from)).push(edge);
    (into.get(edge.to) || into.set(edge.to, []).get(edge.to)).push(edge);
  }
  return { graph, nodes, out: id => out.get(id) || [], into: id => into.get(id) || [] };
}

export const label = node => node.type === "file" ? node.file : ["function", "component", "value", "class"].includes(node.type) ? `${node.name} (${node.file}:${node.line})` : `${node.type} ${node.name}`;

const words = value => value.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
export function search(brain, text, limit = 15) {
  const wanted = words(text), exact = text.trim().toLowerCase();
  if (!wanted.length) return [];
  return [...brain.nodes.values()].map(node => {
    const name = words(node.name), place = words(node.file || "");
    let score = [node.id, node.name, node.file].some(value => value?.toLowerCase() === exact) ? 100 : 0;
    for (const word of wanted) score += name.includes(word) ? 10 : name.some(part => part.startsWith(word) || word.length > 4 && word.startsWith(part) && part.length > 3) ? 6 : place.includes(word) ? 3 : 0;
    if (score) score += Math.min(3, brain.into(node.id).length / 10) + (ENTRY.has(node.type) ? 1 : 0) - (node.area === "tests" ? 4 : 0);
    return { node, score };
  }).filter(item => item.score > 2).sort((a, b) => b.score - a.score || a.node.id.localeCompare(b.node.id)).slice(0, limit);
}

/** One node from an id, name, path or address. Throws a helpful message when it is unclear. */
export function find(brain, text) {
  const value = String(text || "").trim();
  if (brain.nodes.has(value)) return brain.nodes.get(value);
  const same = [...brain.nodes.values()].filter(node => node.name === value || node.file === value && node.type === "file" || node.id.endsWith(` ${value}`));
  if (same.length === 1) return same[0];
  const live = same.filter(node => node.area !== "tests");
  if (live.length === 1) return live[0];
  const options = (same.length ? same : search(brain, value, 6).map(item => item.node)).slice(0, 8);
  throw new Error(options.length ? `"${value}" is not one exact match. Use one of these:\n${options.map(node => `  ${node.id}`).join("\n")}` : `Nothing in the project matches "${value}".`);
}

const list = (title, items, limit = 40) => items.length ? `${title} (${items.length})\n${items.slice(0, limit).map(item => `  ${item}`).join("\n")}${items.length > limit ? `\n  … and ${items.length - limit} more` : ""}` : "";
const grouped = (edges, other, brain) => {
  const kinds = new Map();
  for (const edge of edges) if (edge.kind !== "contains") kinds.set(edge.kind, [...kinds.get(edge.kind) || [], label(brain.nodes.get(edge[other]))]);
  return [...kinds].map(([kind, items]) => list(`  ${kind}`, [...new Set(items)].sort(), 25)).join("\n");
};

export function context(brain, text) {
  const node = find(brain, text), inside = brain.out(node.id).filter(edge => edge.kind === "contains").map(edge => label(brain.nodes.get(edge.to)));
  const facts = [node.type, node.area, node.exported && "exported", node.client && "runs in the browser", node.serverOnly && "server only", node.schedule && `schedule ${node.schedule.join(", ")} (UTC)`].filter(Boolean).join(" · ");
  return [`${label(node)}\n${facts}`, list("Contains", inside), `Depends on\n${grouped(brain.out(node.id), "to", brain) || "  nothing in this project"}`, `Used by\n${grouped(brain.into(node.id), "from", brain) || "  nothing in this project"}`].filter(Boolean).join("\n\n");
}

/** Everything that could behave differently if this changes, nearest first. */
export function affected(brain, ids, depth = 12) {
  const found = new Map(ids.map(id => [id, 0])), queue = [...ids];
  const reach = (id, distance) => { if (!found.has(id)) { found.set(id, distance); queue.push(id); } };
  while (queue.length) {
    const id = queue.shift(), distance = found.get(id), node = brain.nodes.get(id);
    if (distance >= depth) continue;
    // A changed file affects what is inside it; changed data or styles affect every importer.
    if (distance === 0 && node.type === "file") for (const edge of brain.out(id)) if (edge.kind === "contains" && !found.has(edge.to)) { found.set(edge.to, 0); queue.push(edge.to); }
    for (const edge of brain.into(id)) {
      if (!DEPENDS.has(edge.kind)) continue;
      // Importing a code file only matters for its top-level statements; named parts are followed one by one.
      if (edge.kind === "imports" && distance === 0 && ids.includes(id) && node.type === "file" && brain.out(id).some(item => item.kind === "contains")) continue;
      reach(edge.from, distance + 1);
    }
  }
  for (const id of ids) found.delete(id);
  return found;
}

/** Everything this needs to work, followed part by part. */
export function needed(brain, ids) {
  const found = new Set(ids), queue = [...ids];
  while (queue.length) for (const edge of brain.out(queue.shift())) if ((FLOW.has(edge.kind) || edge.kind === "contains" && ids.includes(edge.from)) && !found.has(edge.to)) { found.add(edge.to); queue.push(edge.to); }
  for (const id of ids) found.delete(id);
  return found;
}

export function impact(brain, texts, depth) {
  const starts = [texts].flat().map(text => typeof text === "string" ? find(brain, text) : text), found = affected(brain, starts.map(node => node.id), depth);
  const items = [...found].map(([id, distance]) => ({ node: brain.nodes.get(id), distance })).filter(item => item.distance > 0);
  const of = (...types) => items.filter(item => types.includes(item.node.type));
  const direct = items.filter(item => item.distance === 1 && !ENTRY.has(item.node.type) && item.node.area !== "tests");
  const pages = of("page"), endpoints = of("endpoint"), jobs = of("scheduled job"), tests = [...new Set(items.filter(item => item.node.area === "tests").map(item => item.node.file))];
  const reach = pages.length + endpoints.length;
  const risk = reach >= 20 ? "HIGH" : reach >= 5 || jobs.length ? "MEDIUM" : "LOW";
  return [`Changing ${starts.map(label).slice(0, 6).join(", ")}${starts.length > 6 ? ` and ${starts.length - 6} more` : ""}`,
    `Risk: ${risk} — ${pages.length} pages, ${endpoints.length} API addresses, ${jobs.length} scheduled jobs, ${items.length} parts in total`,
    list("Directly connected", direct.map(item => label(item.node)).sort()), list("Pages", pages.map(item => item.node.name).sort()), list("API addresses", endpoints.map(item => item.node.name).sort()),
    list("Scheduled jobs", jobs.map(item => item.node.name).sort()), tests.length ? list("Tests to run", tests.sort()) : "Tests to run\n  none found: nothing tests this directly"].filter(Boolean).join("\n\n");
}

/** Shortest route from one part to another, in the direction the code runs. */
export function trace(brain, fromText, toText) {
  const from = find(brain, fromText), to = find(brain, toText);
  const walk = (start, goal, files) => {
    const previous = new Map([[start, null]]), queue = [start];
    while (queue.length) {
      const id = queue.shift();
      if (id === goal) { const steps = []; for (let step = id; step; step = previous.get(step)?.from) steps.unshift({ id: step, edge: previous.get(step)?.edge }); return steps; }
      for (const edge of brain.out(id)) if ((FLOW.has(edge.kind) || edge.kind === "contains" || files && edge.kind === "imports") && !previous.has(edge.to)) { previous.set(edge.to, { from: id, edge }); queue.push(edge.to); }
    }
  };
  // Prefer the exact calls; fall back to "this file imports that one".
  const forward = walk(from.id, to.id) || walk(from.id, to.id, true), steps = forward || walk(to.id, from.id) || walk(to.id, from.id, true);
  if (!steps) return `${label(from)} and ${label(to)} are not connected in either direction.`;
  return `${forward ? "" : "Connected the other way round:\n"}${steps.map((step, index) => `${"  ".repeat(index)}${step.edge ? `${step.edge.kind} → ` : ""}${label(brain.nodes.get(step.id))}`).join("\n")}`;
}

/** Follow one workflow from where it starts to the data, settings and services it touches. */
export function flow(brain, text, depth = 7) {
  const start = find(brain, text), seen = new Set([start.id]), lines = [label(start)], ends = new Map();
  const visit = (id, level) => {
    for (const edge of brain.out(id)) {
      if (!FLOW.has(edge.kind)) continue;
      const node = brain.nodes.get(edge.to);
      if (["table", "database function", "setting", "service"].includes(node.type)) ends.set(node.id, node);
      if (node.type === "value" || node.type === "setting" || seen.has(edge.to)) { if (!seen.has(edge.to)) { seen.add(edge.to); if (level < depth) visit(edge.to, level + 1); } continue; }
      seen.add(edge.to);
      if (lines.length < 90) lines.push(`${"  ".repeat(level)}${edge.kind} → ${label(node)}`);
      if (level < depth) visit(edge.to, level + 1);
    }
  };
  visit(start.id, 1);
  const of = type => [...ends.values()].filter(node => node.type === type).map(node => node.name).sort();
  return [lines.join("\n") + (lines.length >= 90 ? "\n  … shortened" : ""), list("Database tables", of("table")), list("Database functions", of("database function")), list("Outside services", of("service")), list("Settings read", of("setting"))].filter(Boolean).join("\n\n");
}

const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 32e6 });
/** The parts touched by uncommitted work, or by everything since `base`. */
export function changedParts(brain, base) {
  if (base && !/^[\w./@^~-]+$/.test(base) || base?.startsWith("-")) throw new Error("Give a branch, tag or commit.");
  const from = base ? git("merge-base", base, "HEAD").trim() : "HEAD", parts = new Map(), files = new Set();
  let file;
  for (const line of git("diff", "--unified=0", "--no-color", "--no-ext-diff", from).split("\n")) {
    if (line.startsWith("+++ ")) { file = line === "+++ /dev/null" ? undefined : line.slice(6); if (file) files.add(file); continue; }
    const hunk = line.match(/^@@ -\S+ \+(\d+)(?:,(\d+))? @@/);
    if (!hunk || !file || !brain.nodes.has(file)) continue;
    const first = Number(hunk[1]), last = first + Math.max(1, Number(hunk[2] ?? 1)) - 1;
    const inside = brain.out(file).filter(edge => edge.kind === "contains").map(edge => brain.nodes.get(edge.to)).sort((a, b) => a.line - b.line);
    const hit = inside.filter((node, index) => node.line <= last && (inside[index + 1]?.line ?? Infinity) > first);
    for (const node of hit.length ? hit : [brain.nodes.get(file)]) parts.set(node.id, node);
  }
  for (const name of git("ls-files", "--others", "--exclude-standard").split("\n").filter(Boolean)) if (brain.nodes.has(name)) { files.add(name); parts.set(name, brain.nodes.get(name)); }
  return { files: [...files], parts: [...parts.values()] };
}
export function changes(brain, base) {
  const { files, parts } = changedParts(brain, base);
  if (!files.length) return "No changes found.";
  const code = parts.filter(node => node.area !== "tests");
  return `${files.length} changed files, ${parts.length} changed parts\n\n${code.length ? impact(brain, code) : "Only tests or files outside the graph changed."}`;
}

export function overview(brain) {
  const count = (items, key) => Object.entries(items.reduce((sum, item) => ({ ...sum, [item[key]]: (sum[item[key]] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).map(([name, total]) => `${name} ${total}`).join(" · ");
  const hubs = [...brain.nodes.values()].filter(node => !["file", "setting"].includes(node.type) && node.area !== "tests").map(node => ({ node, uses: brain.into(node.id).filter(edge => edge.kind !== "contains" && areaOf(brain.nodes.get(edge.from).file || "") !== "tests").length })).sort((a, b) => b.uses - a.uses).slice(0, 12);
  return [`${brain.graph.nodes.length} parts, ${brain.graph.edges.length} connections (built ${brain.graph.builtAt.slice(0, 16).replace("T", " ")} UTC in ${brain.graph.seconds}s)`, `Parts: ${count(brain.graph.nodes, "type")}`, `Areas: ${count(brain.graph.nodes, "area")}`, list("Most connected parts: change these with care", hubs.map(({ node, uses }) => `${uses}× ${label(node)}`))].join("\n\n");
}
