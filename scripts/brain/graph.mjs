// SaaSFolio's code brain: one graph of every file, function, page, API, database
// table, setting, scheduled job and outside service, and how they connect.
// Built with the TypeScript compiler the project already uses; nothing leaves this machine.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { addContent } from "./content.mjs";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const OUTPUT = path.join(ROOT, ".brain");
const VERSION = 7;
const CODE = /\.(?:tsx?|mjs|js)$/;
const IGNORED = /^(?:\.brain\/|docs\/|marketing\/|public\/|next-env\.d\.ts)/;
const METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"]);
// Files the framework or a person starts directly, so nothing needs to import them.
const FRAMEWORK = /^(?:app\/(?:.*\/)?(?:page|route|layout|template|loading|error|not-found|global-error|opengraph-image|twitter-image|icon|apple-icon|sitemap|robots|manifest|default)\.(?:tsx?|js)|proxy\.ts|instrumentation(?:-client)?\.ts|(?:next|postcss|eslint)\.config\.mjs)$/;

export function repositoryFiles() {
  const list = args => execFileSync("git", ["ls-files", "-z", ...args], { cwd: ROOT, encoding: "utf8", maxBuffer: 32e6 }).split("\0").filter(Boolean);
  return [...new Set([...list([]), ...list(["--others", "--exclude-standard"])])].filter(file => !IGNORED.test(file) && existsSync(path.join(ROOT, file))).sort();
}

export function areaOf(file) {
  if (/\.test\.mjs$/.test(file) || file.startsWith("supabase/tests/")) return "tests";
  if (file.startsWith("app/api/") || file.startsWith("app/go/")) return "api";
  if (file.startsWith("app/")) return "pages";
  if (file.startsWith("components/")) return "interface";
  if (file.startsWith("lib/server/")) return "server";
  if (file.startsWith("lib/data/")) return "data";
  if (file.startsWith("lib/")) return "logic";
  if (file.startsWith("scripts/")) return "scripts";
  if (file.startsWith("supabase/")) return "database";
  if (file.startsWith(".github/")) return "automation";
  return "setup";
}

/** "/discounts/[slug]" for app/discounts/[slug]/page.tsx. Route groups and slots do not appear in addresses. */
export function routeOf(file) {
  const folder = path.posix.dirname(file).replace(/^app\/?/, "").split("/").filter(part => part && !/^\(.*\)$/.test(part) && !part.startsWith("@")).join("/");
  return `/${folder === "." ? "" : folder}`;
}
export function routeMatches(pattern, address) {
  const wanted = pattern.split("/").filter(Boolean), actual = address.split(/[?#]/)[0].split("/").filter(Boolean);
  for (let index = 0; index < wanted.length; index++) {
    if (/^\[\[?\.\.\./.test(wanted[index])) return actual.length > index || wanted[index].startsWith("[[");
    if (actual[index] === undefined || !wanted[index].startsWith("[") && !actual[index].includes("*") && wanted[index] !== actual[index]) return false;
  }
  return wanted.length === actual.length;
}

function compilerProgram(files) {
  const config = ts.readConfigFile(path.join(ROOT, "tsconfig.json"), ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, ROOT);
  return ts.createProgram(files.map(file => path.join(ROOT, file)), { ...options, allowJs: true, checkJs: false, noEmit: true, incremental: false, skipLibCheck: true });
}

const functionLike = node => node && (ts.isArrowFunction(node) || ts.isFunctionExpression(node) || ts.isCallExpression(node) && node.arguments.some(functionLike));
const literalText = node => ts.isStringLiteralLike(node) ? node.text : ts.isTemplateExpression(node) ? node.head.text + node.templateSpans.map(span => `*${span.literal.text}`).join("") : undefined;

function readWorkflow(text) {
  const cron = [...text.matchAll(/cron:\s*["']?([^"'\n#]+)/g)].map(match => match[1].trim());
  const commands = [];
  const lines = text.split("\n");
  for (let index = 0; index < lines.length; index++) {
    const match = lines[index].match(/^(\s*)(?:-\s+)?run:\s*(.*)$/);
    if (!match) continue;
    if (!/^[|>]/.test(match[2])) { commands.push(match[2]); continue; }
    while (index + 1 < lines.length && (!lines[index + 1].trim() || lines[index + 1].search(/\S/) > match[1].length)) commands.push(lines[++index].trim());
  }
  return { name: text.match(/^name:\s*(.+)$/m)?.[1].trim(), cron, commands: commands.filter(Boolean) };
}

export function buildGraph() {
  const started = Date.now(), files = repositoryFiles(), known = new Set(files);
  const nodes = new Map(), edges = new Map();
  const node = (id, data) => { if (!nodes.has(id)) nodes.set(id, { id, ...data }); return id; };
  const link = (from, to, kind, line) => {
    if (from === to || !from || !to) return;
    const key = `${from}\n${to}\n${kind}`;
    if (!edges.has(key)) edges.set(key, { from, to, kind, ...(line ? { line } : {}) });
  };
  const relative = absolute => path.relative(ROOT, absolute).split(path.sep).join("/");
  for (const file of files) if (CODE.test(file) || /\.(?:json|css|sql|ya?ml|txt)$/.test(file)) node(file, { type: "file", name: path.posix.basename(file), area: areaOf(file), file });

  const program = compilerProgram(files.filter(file => CODE.test(file))), checker = program.getTypeChecker();
  const owners = new Map(); // declaration → graph node
  const sources = program.getSourceFiles().filter(source => known.has(relative(source.fileName)) && CODE.test(source.fileName));

  // First pass: every named top-level piece of code.
  for (const source of sources) {
    const file = relative(source.fileName), entry = nodes.get(file);
    const directives = source.statements.filter(statement => ts.isExpressionStatement(statement) && ts.isStringLiteral(statement.expression)).map(statement => statement.expression.text);
    if (directives.includes("use client")) entry.client = true;
    entry.lines = source.getLineStarts().length;
    // A tool people run by hand says so in its own notes.
    if (file.startsWith("scripts/") && source.text.includes(`node ${file}`)) entry.manual = true;
    const add = (name, declaration, kind, exported) => {
      const id = node(`${file}#${name}`, { type: kind, name, area: entry.area, file, line: source.getLineAndCharacterOfPosition(declaration.getStart(source)).line + 1, ...(exported ? { exported: true } : {}) });
      owners.set(declaration, id); link(file, id, "contains");
    };
    for (const statement of source.statements) {
      const flags = ts.canHaveModifiers(statement) ? ts.getModifiers(statement) || [] : [];
      const exported = flags.some(flag => flag.kind === ts.SyntaxKind.ExportKeyword), isDefault = flags.some(flag => flag.kind === ts.SyntaxKind.DefaultKeyword);
      if (ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) {
        const name = statement.name?.text || (isDefault ? "default" : undefined);
        if (name) add(name, statement, ts.isClassDeclaration(statement) ? "class" : /^[A-Z]/.test(name) && file.endsWith(".tsx") ? "component" : "function", exported);
      } else if (ts.isVariableStatement(statement)) for (const declaration of statement.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name)) continue;
        const callable = functionLike(declaration.initializer);
        if (exported || callable) add(declaration.name.text, declaration, callable ? /^[A-Z][a-z]/.test(declaration.name.text) && file.endsWith(".tsx") ? "component" : "function" : "value", exported);
      }
    }
    if (/^app\/.*\bpage\.tsx$|^app\/page\.tsx$/.test(file)) { const id = node(`page ${routeOf(file)}`, { type: "page", name: routeOf(file), area: "pages", file }); link(id, file, "starts"); }
    if (/^app\/.*\broute\.tsx?$/.test(file)) for (const method of METHODS) if (nodes.has(`${file}#${method}`)) { const id = node(`${method} ${routeOf(file)}`, { type: "endpoint", name: `${method} ${routeOf(file)}`, area: "api", file }); link(id, `${file}#${method}`, "starts"); }
    const special = file.match(/^app\/((?:.*\/)?)(sitemap|robots|manifest)\.tsx?$/);
    if (special) { const address = `/${special[1]}${{ sitemap: "sitemap.xml", robots: "robots.txt", manifest: "manifest.webmanifest" }[special[2]]}`; link(node(`page ${address}`, { type: "page", name: address, area: "pages", file }), file, "starts"); }
  }

  // Database objects come from the migrations, so a query for anything else is a finding.
  for (const file of files.filter(name => /^supabase\/migrations\/.*\.sql$/.test(name))) {
    const sql = readFileSync(path.join(ROOT, file), "utf8");
    for (const [, name] of sql.matchAll(/create table (?:if not exists )?(?:public\.)?"?(\w+)"?/gi)) link(node(`table ${name}`, { type: "table", name, area: "database", file }), file, "defined in");
    for (const [, name] of sql.matchAll(/create (?:or replace )?function (?:public\.)?"?(\w+)"?\s*\(/gi)) link(node(`function ${name}`, { type: "database function", name, area: "database", file }), file, "defined in");
    for (const [, name, body] of sql.matchAll(/create (?:or replace )?function (?:public\.)?"?(\w+)"?\s*\(([\s\S]*?)\$\$;/gi)) for (const [, table] of body.matchAll(/\b(?:from|into|update|join)\s+(?:only\s+)?public\.(\w+)/gi)) if (nodes.has(`table ${table}`)) link(`function ${name}`, `table ${table}`, "queries");
  }

  // Second pass: connections, from the real symbol each name refers to.
  const unresolved = [], links = [];
  for (const source of sources) {
    const file = relative(source.fileName), test = areaOf(file) === "tests";
    const lineOf = item => source.getLineAndCharacterOfPosition(item.getStart(source)).line + 1;
    const resolvePath = value => {
      const clean = value.split(/[?#]/)[0];
      const candidates = clean.startsWith(".") ? [path.posix.normalize(path.posix.join(path.posix.dirname(file), clean))] : clean.startsWith("@/") ? [clean.slice(2)] : [clean, path.posix.normalize(path.posix.join(path.posix.dirname(file), clean))];
      return candidates.find(candidate => nodes.has(candidate) && candidate.includes("."));
    };
    const visit = (item, owner) => {
      owner = owners.get(item) || owner;
      if ((ts.isImportDeclaration(item) || ts.isExportDeclaration(item)) && item.moduleSpecifier && ts.isStringLiteral(item.moduleSpecifier) || ts.isCallExpression(item) && item.expression.kind === ts.SyntaxKind.ImportKeyword && item.arguments[0] && ts.isStringLiteral(item.arguments[0])) {
        const specifier = (item.moduleSpecifier || item.arguments[0]).text;
        const found = ts.resolveModuleName(specifier, source.fileName, program.getCompilerOptions(), ts.sys).resolvedModule;
        const target = found && known.has(relative(found.resolvedFileName)) ? relative(found.resolvedFileName) : resolvePath(specifier);
        const typeOnly = Boolean(item.importClause?.isTypeOnly || item.isTypeOnly);
        if (target) link(file, target, typeOnly ? "imports types" : ts.isCallExpression(item) ? "loads" : "imports", lineOf(item));
        else if (/^(?:\.|@\/)/.test(specifier) && !test) unresolved.push({ file, line: lineOf(item), specifier });
        if (specifier === "server-only") nodes.get(file).serverOnly = true;
        if (specifier.startsWith("@supabase/") && !typeOnly && !test) link(file, node("service Supabase", { type: "service", name: "Supabase", area: "services" }), "contacts", lineOf(item));
        if (ts.isImportDeclaration(item)) return;
      }
      if (ts.isIdentifier(item) && !ts.isPropertyAssignment(item.parent) || ts.isIdentifier(item) && ts.isPropertyAssignment(item.parent) && item.parent.initializer === item) {
        let symbol = checker.getSymbolAtLocation(item);
        if (symbol && ts.isShorthandPropertyAssignment(item.parent)) symbol = checker.getShorthandAssignmentValueSymbol(item.parent);
        if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
        const target = symbol?.declarations?.map(declaration => owners.get(declaration)).find(Boolean);
        if (target && !(owners.get(item.parent) === target)) {
          const parent = item.parent;
          const kind = ts.isJsxOpeningLikeElement(parent) && parent.tagName === item ? "renders" : (ts.isCallExpression(parent) || ts.isNewExpression(parent)) && parent.expression === item ? "calls" : "uses";
          link(owner, target, kind, lineOf(item));
        }
      }
      if (ts.isPropertyAccessExpression(item) && item.expression.getText(source) === "process.env") link(owner, node(`setting ${item.name.text}`, { type: "setting", name: item.name.text, area: "setup" }), "reads", lineOf(item));
      if (ts.isCallExpression(item) && ts.isPropertyAccessExpression(item.expression) && item.arguments[0] && ts.isStringLiteralLike(item.arguments[0])) {
        const method = item.expression.name.text, value = item.arguments[0].text, receiver = item.expression.expression.getText(source);
        if (method === "from" && !/(?:^|\.)(?:Array|Buffer|Object)$|Array$/.test(receiver) && !test && /^\w+$/.test(value) && file.startsWith("scripts/") === false) link(owner, node(`table ${value}`, { type: "table", name: value, area: "database", missing: true }), "queries", lineOf(item));
        if (method === "rpc" && !test) link(owner, node(`function ${value}`, { type: "database function", name: value, area: "database", missing: true }), "queries", lineOf(item));
      }
      const value = literalText(item);
      if (value !== undefined) {
        const rpc = value.match(/\/rest\/v1\/rpc\/(\w+)/); if (rpc && nodes.has(`function ${rpc[1]}`)) link(owner, `function ${rpc[1]}`, "queries", lineOf(item));
        if (/^\*?\/(?:api|go)\//.test(value) && !/\s/.test(value)) links.push({ owner, file, line: lineOf(item), address: value.replace(/^\*/, ""), request: true, test });
        else if (/^\/(?!\/)[\w\-/[\]#?=&.*]*$/.test(value) && ts.isJsxAttribute(item.parent?.kind === ts.SyntaxKind.JsxExpression ? item.parent.parent : item.parent) ) {
          const attribute = item.parent.kind === ts.SyntaxKind.JsxExpression ? item.parent.parent : item.parent;
          if (attribute.name.getText(source) === "href") links.push({ owner, file, line: lineOf(item), address: value, test });
        } else if (/^(?:\.{1,2}\/|@\/|app\/|components\/|lib\/|scripts\/|supabase\/|\.github\/)[^\s*]+\.\w+$/.test(value)) { const target = resolvePath(value); if (target) link(owner, target, "loads", lineOf(item)); }
        else if (file.startsWith("scripts/") && /^[a-z][\w-]+$/.test(value) && nodes.has(`scripts/${value}.mjs`)) link(owner, `scripts/${value}.mjs`, "runs", lineOf(item));
        else if (/^[\w-]+\.(?:json|txt)$/.test(value) && nodes.has(`lib/data/${value}`)) link(owner, `lib/data/${value}`, "loads", lineOf(item));
        const call = item.parent && ts.isCallExpression(item.parent) ? item.parent.expression.getText(source) : "";
        const host = /^https:\/\/([a-z0-9.-]+)/i.exec(value)?.[1];
        if (host && !test && (/(?:^|\.)(?:fetch|request)$/.test(call) || /^api\./.test(host) && /^(?:lib\/server|app\/api)\//.test(file))) link(owner, node(`service ${host}`, { type: "service", name: host, area: "services" }), "contacts", lineOf(item));
      }
      ts.forEachChild(item, child => visit(child, owner));
    };
    visit(source, file);
  }
  const pages = [...nodes.values()].filter(item => item.type === "page" || item.type === "endpoint");
  const broken = [];
  for (const item of links) {
    const address = item.address.split(/[?#]/)[0] || "/";
    if (/^\/[^*]*\*$/.test(address) && address.split("/").length === 2 && address !== "/*") continue;
    // A file in public/ is served at its own address, such as /offer-icons.svg.
    if (path.posix.extname(address) && !address.includes("*") && existsSync(path.join(ROOT, "public", address))) continue;
    const targets = pages.filter(page => routeMatches(page.name.replace(/^[A-Z]+ /, ""), address));
    for (const target of targets) link(item.owner, target.id, item.request ? "requests" : "links to", item.line);
    // "/api/auth" as a cookie path or crawl rule is the start of real addresses, not a request.
    if (!targets.length && pages.some(page => page.name.replace(/^[A-Z]+ /, "").startsWith(`${address.replace(/\/$/, "")}/`))) continue;
    if (!targets.length && !item.test) broken.push({ file: item.file, line: item.line, address: item.address, request: Boolean(item.request) });
  }

  if (nodes.has(".mcp.json")) for (const [, target] of readFileSync(path.join(ROOT, ".mcp.json"), "utf8").matchAll(/"((?:scripts)\/[^"]+)"/g)) if (nodes.has(target)) link(".mcp.json", target, "runs");

  // Brands, categories and articles, from the live catalog.
  const missingContent = addContent({ node, link, has: id => nodes.has(id), dataFiles: files.filter(file => /^lib\/data\/.*\.ts$/.test(file)).map(file => [file, readFileSync(path.join(ROOT, file), "utf8")]) });

  // Commands and scheduled jobs.
  const manifest = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8")), commandFindings = [];
  const connectCommand = (from, command, where) => {
    for (const [, name] of command.matchAll(/npm run (?:-s |--silent )?([\w:.-]+)/g)) {
      if (manifest.scripts[name]) link(from, `command ${name}`, "runs"); else commandFindings.push({ where, problem: `runs "npm run ${name}", which does not exist` });
    }
    for (const [, target] of command.matchAll(/(?:^|[\s"'])((?:scripts|supabase|lib)\/[\w./*-]+\.(?:mjs|js|ts|sql))/g)) {
      if (target.includes("*")) { const pattern = new RegExp(`^${target.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*")}$`); for (const file of files) if (pattern.test(file)) link(from, file, "runs"); }
      else if (nodes.has(target)) link(from, target, "runs"); else commandFindings.push({ where, problem: `runs ${target}, which does not exist` });
    }
  };
  for (const name of Object.keys(manifest.scripts)) node(`command ${name}`, { type: "command", name: `npm run ${name}`, area: "automation", file: "package.json" });
  for (const [name, command] of Object.entries(manifest.scripts)) connectCommand(`command ${name}`, command, `package.json script "${name}"`);
  const documented = new Set();
  for (const file of files.filter(name => /^\.github\/workflows\/.*\.ya?ml$/.test(name))) {
    const text = readFileSync(path.join(ROOT, file), "utf8"), workflow = readWorkflow(text);
    const id = node(`job ${path.posix.basename(file)}`, { type: "scheduled job", name: workflow.name || file, area: "automation", file, ...(workflow.cron.length ? { schedule: workflow.cron } : {}) });
    link(id, file, "defined in");
    for (const command of workflow.commands) connectCommand(id, command, file);
    for (const [, name] of text.matchAll(/^\s+([A-Z][A-Z0-9_]+):\s/gm)) { documented.add(name); if (nodes.has(`setting ${name}`)) link(id, `setting ${name}`, "provides"); }
  }
  for (const example of [".env.example", ...files.filter(name => /\.env\.example$/.test(name)), "docs/production.env.example", "docs/SEO.env.example"]) {
    if (existsSync(path.join(ROOT, example))) for (const [, name] of readFileSync(path.join(ROOT, example), "utf8").matchAll(/^\s*#?\s*([A-Z][A-Z0-9_]+)\s*=/gm)) documented.add(name);
  }
  for (const item of nodes.values()) if (item.type === "setting" && documented.has(item.name)) item.documented = true;

  const graph = {
    version: VERSION, builtAt: new Date().toISOString(), fingerprint: fingerprint(files), seconds: Math.round((Date.now() - started) / 100) / 10,
    nodes: [...nodes.values()], edges: [...edges.values()].filter(edge => nodes.has(edge.from) && nodes.has(edge.to)),
    raw: { missingContent, unresolved, broken, commandFindings, entryFiles: files.filter(file => FRAMEWORK.test(file)) },
  };
  mkdirSync(OUTPUT, { recursive: true });
  writeFileSync(path.join(OUTPUT, "graph.json"), JSON.stringify(graph));
  return graph;
}

function fingerprint(files) {
  const digest = createHash("sha256").update(String(VERSION));
  for (const file of files) { const info = statSync(path.join(ROOT, file)); digest.update(`${file}:${info.size}:${Math.round(info.mtimeMs)}\n`); }
  return digest.digest("hex").slice(0, 20);
}

/** The saved graph when nothing has changed since, otherwise a fresh one. */
export function loadGraph() {
  try {
    const saved = JSON.parse(readFileSync(path.join(OUTPUT, "graph.json"), "utf8"));
    if (saved.version === VERSION && saved.fingerprint === fingerprint(repositoryFiles())) return saved;
  } catch { /* first run */ }
  return buildGraph();
}
