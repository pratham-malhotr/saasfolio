// What the brain looks for on every run. Errors are things that are broken and stop a
// release; warnings are worth a look and never block.
import { label } from "./query.mjs";

// Set by the platform, the shell or CI rather than by the owner.
const PLATFORM_SETTINGS = /^(?:NODE_ENV|NEXT_RUNTIME|NEXT_PHASE|CI|HOME|PATH|TMPDIR|PORT|VERCEL\w*|GITHUB_\w+|RUNNER_\w+|CHROME_PATH|GH_TOKEN|SOURCE_DATE_EPOCH|PG\w+)$/;
// Reaching one of these shows that a write address is protected.
const PROTECTION = /^(?:enforceLimit|requireUser|requireStaff|requireOwner|requireAdmin|authorizedMonitor|verifyWebhook\w*|verify\w*Signature\w*|\w*[Ss]taff\w*|currentUser)$/;
// Looked at by a person and fine as they are. Keep the reason next to the name.
const REVIEWED = {
  "POST /api/newsletter/unsubscribe": "needs the secret 64-character link from the email",
  "POST /api/verify-code": "only checks the typed text; reads and stores nothing",
};

export function runChecks(brain) {
  const { graph, nodes } = brain, errors = [], warnings = [];
  const error = (check, message) => errors.push({ check, message }), warn = (check, message) => warnings.push({ check, message });
  for (const item of graph.raw.unresolved) error("imports", `${item.file}:${item.line} imports "${item.specifier}", which does not exist`);
  for (const item of graph.raw.broken) error(item.request ? "api requests" : "internal links", `${item.file}:${item.line} points to ${item.address}, which has no page or API`);
  for (const item of graph.raw.missingContent) error("brands", item);
  for (const item of graph.raw.commandFindings) error("commands and jobs", `${item.where} ${item.problem}`);
  for (const node of nodes.values()) if (node.missing && !node.file) for (const edge of brain.into(node.id)) error("database", `${label(nodes.get(edge.from))} uses ${node.type} "${node.name}", which no migration creates`);

  // Server-only code pulled into the browser fails the build or leaks secrets.
  for (const start of nodes.values()) {
    if (!start.client) continue;
    const previous = new Map([[start.id, null]]), queue = [start.id];
    while (queue.length) {
      const id = queue.shift();
      if (nodes.get(id).serverOnly) { const steps = []; for (let step = id; step; step = previous.get(step)) steps.unshift(step); error("browser safety", `browser code reaches server-only code: ${steps.join(" → ")}`); break; }
      for (const edge of brain.out(id)) if (edge.kind === "imports" && !previous.has(edge.to)) { previous.set(edge.to, id); queue.push(edge.to); }
    }
  }

  for (const node of nodes.values()) if (node.type === "setting" && !node.documented && !PLATFORM_SETTINGS.test(node.name)) {
    const users = brain.into(node.id).map(edge => nodes.get(edge.from)).filter(user => user.area !== "tests");
    if (users.length) warn("settings", `${node.name} is read by ${users[0].file} but is not in an .env.example file`);
  }

  // A partner brand without its own guide earns less than it could.
  for (const node of nodes.values()) if (node.partner && !brain.out(node.id).some(edge => edge.to === "page /discounts/[slug]")) warn("partner brands", `${node.name} has an affiliate link but no discount guide`);

  const entries = new Set(graph.raw.entryFiles);
  for (const node of nodes.values()) if (node.type === "file" && node.area !== "tests" && !node.manual && !entries.has(node.file) && !/^(?:package(?:-lock)?|tsconfig)\.json$|^\.mcp\.json$|^supabase\/|^\.github\/|\.txt$|\.d\.ts$/.test(node.file)) {
    const users = brain.into(node.id).filter(edge => edge.kind !== "contains"), parts = brain.out(node.id).filter(edge => edge.kind === "contains");
    if (!users.length && !parts.some(part => brain.into(part.to).some(edge => nodes.get(edge.from).file !== node.file))) warn("unused files", node.file);
  }

  // Loops between files: Tarjan's strongly connected groups over real imports.
  let counter = 0; const order = new Map(), low = new Map(), stack = [], waiting = new Set();
  const connect = id => {
    order.set(id, counter); low.set(id, counter++); stack.push(id); waiting.add(id);
    for (const edge of brain.out(id)) if (edge.kind === "imports") {
      if (!order.has(edge.to)) { connect(edge.to); low.set(id, Math.min(low.get(id), low.get(edge.to))); } else if (waiting.has(edge.to)) low.set(id, Math.min(low.get(id), order.get(edge.to)));
    }
    if (low.get(id) === order.get(id)) { const group = []; let item; do { item = stack.pop(); waiting.delete(item); group.push(item); } while (item !== id); if (group.length > 1) warn("import loops", group.sort().join(" ↔ ")); }
  };
  for (const node of nodes.values()) if (node.type === "file" && !order.has(node.id)) connect(node.id);

  for (const node of nodes.values()) {
    if (node.type !== "endpoint") continue;
    const seen = new Set([node.id]), queue = [node.id]; let guarded = false;
    while (queue.length && !guarded) for (const edge of brain.out(queue.shift())) if (["starts", "calls", "uses"].includes(edge.kind) && !seen.has(edge.to)) { seen.add(edge.to); queue.push(edge.to); if (PROTECTION.test(nodes.get(edge.to).name)) guarded = true; }
    if (/^(?:POST|PUT|PATCH|DELETE) /.test(node.name) && !guarded && !Object.hasOwn(REVIEWED, node.name)) warn("write protection", `${node.name} has no rate limit, sign-in or signature check that the brain can see (${node.file})`);
    const tested = [...seen, node.file].some(id => (id === node.file || nodes.get(id)?.file === node.file) && brain.into(id).some(edge => nodes.get(edge.from).area === "tests")) || brain.into(node.id).some(edge => /^(?:tests|scripts)$/.test(nodes.get(edge.from).area));
    if (!tested) warn("untested addresses", `${node.name} (${node.file})`);
  }
  return { errors, warnings };
}

export function report({ errors, warnings }, graph) {
  const group = items => Object.entries(items.reduce((all, item) => ({ ...all, [item.check]: [...all[item.check] || [], item.message] }), {})).map(([check, messages]) => `  ${check} (${messages.length})\n${messages.slice(0, 30).map(message => `    ${message}`).join("\n")}${messages.length > 30 ? `\n    … and ${messages.length - 30} more` : ""}`).join("\n");
  return [`Checked ${graph.nodes.length} parts and ${graph.edges.length} connections.`, errors.length ? `ERRORS: ${errors.length}\n${group(errors)}` : "Errors: none", warnings.length ? `Warnings: ${warnings.length}\n${group(warnings)}` : "Warnings: none"].join("\n\n");
}
