// npm run brain -- <question>. See docs/CODE-BRAIN.md.
import { buildGraph, loadGraph } from "./graph.mjs";
import { report, runChecks } from "./checks.mjs";
import { changes, context, flow, impact, indexGraph, label, overview, search, trace } from "./query.mjs";

const [command = "overview", ...args] = process.argv.slice(2), text = args.filter(arg => !arg.startsWith("--")).join(" ");
const option = name => args.find(arg => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
try {
  const brain = indexGraph(command === "build" ? buildGraph() : loadGraph());
  const needs = () => { if (!text) throw new Error(`Say what to look at, for example: npm run brain -- ${command} enforceLimit`); return text; };
  const answers = {
    build: () => overview(brain), overview: () => overview(brain),
    find: () => search(brain, needs()).map(({ node }) => label(node)).join("\n") || "Nothing found.",
    context: () => context(brain, needs()), impact: () => impact(brain, needs()), flow: () => flow(brain, needs()),
    trace: () => { const [from, to] = text.split(/\s+to\s+/); if (!to) throw new Error("Use: npm run brain -- trace <part> to <part>"); return trace(brain, from, to); },
    changes: () => changes(brain, option("base")),
    check: () => { const result = runChecks(brain); if (result.errors.length) process.exitCode = 1; return report(result, brain.graph); },
    map: async () => { const { writeMap } = await import("./map.mjs"); return `Open this file in a browser:\n${writeMap(brain)}`; },
  };
  if (!Object.hasOwn(answers, command)) throw new Error(`Unknown question "${command}". Choose from: ${Object.keys(answers).join(", ")}`);
  console.log(await answers[command]());
} catch (error) { console.error(error.message); process.exitCode = 1; }
