# Code brain

One graph of the whole project: every file, function, page, API address, database table, setting, scheduled job and outside service, and how they connect. It is built from the source with the TypeScript compiler in about four seconds. Nothing leaves your computer, no package was added, and it is not part of the website.

## Ask it something

| Question | Command |
| --- | --- |
| What could break if I change this? | `npm run brain -- impact enforceLimit` |
| What uses this, and what does it need? | `npm run brain -- context lib/server/code-pipeline.ts` |
| What happens after this starts? | `npm run brain -- flow "POST /api/inquiries"` |
| How does this reach that? | `npm run brain -- trace "page /submit/offer to table inquiries"` |
| What does my current work affect? | `npm run brain -- changes` (or `--base=origin/main`) |
| Where is something? | `npm run brain -- find affiliate link` |
| Is anything broken? | `npm run brain -- check` |
| Show me everything | `npm run brain -- map`, then open `.brain/map.html` |

The map draws every part as a point in a 3D brain and every connection as a fibre, with nothing written on it. Colours are areas: pages at the front, the database at the lower back, automation in the stem. Drag or use the arrow keys to turn it, scroll to zoom. Click a point to light up what a change there can affect (orange) and what it needs (blue); press Escape to clear, or Space to stop the turning. To learn what a part is called, ask with `find`, `context` or `impact`.

The graph rebuilds itself when a file changes. `.brain/` is not committed.

## Automatic checks

`check` runs on every pull request and on `main`. These stop a release: imports, links, API requests, commands and jobs that point to something missing; database tables or functions that no migration creates; and server-only code reachable from the browser. Pull requests also show what the change can affect in the run summary.

Warnings never stop a release: settings missing from `.env.example`, files nothing uses, loops between files, addresses without a test, and write addresses without visible protection. A warning that a person has reviewed goes in `REVIEWED` in `scripts/brain/checks.mjs`, with the reason.

## AI tools

`.mcp.json` offers the same questions to Claude Code as `brain_*` tools. Claude Code asks once whether to allow it. The tools only read.

## Limits

- It follows names the compiler can resolve. Addresses, table names and file names put together at run time from several pieces may be missed.
- "Can affect" means there is a path, not that something will break.
- Redirects in `next.config.mjs` and database triggers are not followed. Text such as `docs/`, `marketing/` and `public/` is left out.
