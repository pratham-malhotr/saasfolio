# Code brain

One graph of the whole project: every file, function, page, API address, database table, setting, scheduled job and outside service, every brand, category and article on the site, and how they connect. It is built from the source with the TypeScript compiler in about four seconds. Nothing leaves your computer, no package was added, and it is not part of the website.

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

The map draws every part as a point in a 3D brain and every connection as a fibre. Colours are areas: pages at the front, the database at the lower back, automation in the stem. Nothing is written on it until you point at a part.

| Do this | What happens |
| --- | --- |
| Point at a part | Its name, kind and file appear, and its connections light up |
| Click it, or keep the pointer still on it | You fly inside: up to three layers of connections open around it. Orange uses it, blue is what it needs |
| Click another part inside | You go one level deeper |
| Click empty space, or press Escape | You go back one level |
| Drag, or arrow keys | Turns it. Space stops or starts the slow turning |
| Scroll or pinch, or + and - | Moves through the layers |
| N and P, then Enter | Steps through the parts by name, then goes inside, without a mouse |

An inside view shows the busiest parts first: at most 64, 72 and 48 in its three layers. `impact` gives the complete list.

The graph rebuilds itself when a file changes, so a new brand, guide, article, page or API joins it without any setup. Partner brands link to the affiliate list; brands gather by category on the surface of the map. `.brain/` is not committed.

## Automatic checks

`check` runs on every pull request and on `main`. These stop a release: imports, links, API requests, commands and jobs that point to something missing; database tables or functions that no migration creates; and server-only code reachable from the browser. Pull requests also show what the change can affect in the run summary.

Warnings never stop a release: settings missing from `.env.example`, files nothing uses, loops between files, addresses without a test, and write addresses without visible protection. A warning that a person has reviewed goes in `REVIEWED` in `scripts/brain/checks.mjs`, with the reason.

`scripts/audit-every-address.mjs` then opens every page and calls every API address the brain knows, as part of the production checks. A new page or API is covered as soon as it exists. To test the live site without sending anything: `node scripts/audit-every-address.mjs https://saasfolio.tech --read-only`.

## AI tools

`.mcp.json` offers the same questions to Claude Code as `brain_*` tools. Claude Code asks once whether to allow it. The tools only read.

## Limits

- It follows names the compiler can resolve. Addresses, table names and file names put together at run time from several pieces may be missed.
- "Can affect" means there is a path, not that something will break.
- Redirects in `next.config.mjs` and database triggers are not followed. Text such as `docs/`, `marketing/` and `public/` is left out.
