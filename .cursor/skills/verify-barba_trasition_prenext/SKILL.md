---
name: verify-barba_trasition_prenext
description: Serve the barba_trasition_prenext static four-page PREV/NEXT transition demo and drive it like a visitor in headless Chrome to prove a change works. Use after editing the HTML pages, barba.js, nextprev.js or style.css.
---

# Verify barba_trasition_prenext

`barba_trasition_prenext` is a static demo of Barba.js v1 page transitions. Four pages form a loop: `index.html` (`This is a title.`), `2.html` (`Flowers, Why not?`), `3.html` (`The sky.`), `4.html` (`ROAD + ICE`). `a.nav.next` (NEXT) and `a.nav.prev` (PREV) sit outside `.barba-container`; Barba swaps only the container and `nextprev.js` rewrites the buttons' `href` from the new container's `data-prev`/`data-next`. GSAP (CDN) animates the 0.6s slide.

All commands run from the repo root. The driver is `.cursor/skills/verify-barba_trasition_prenext/scripts/verify-web.cjs` (Node 22+, no dependencies; browser commands need Chrome/Chromium, override with `CHROME=/path/to/chrome`). Run it with no arguments to list its commands. Settings (port, build, serve command, ready check) are in `.cursor/skills/verify-barba_trasition_prenext/verify.config.json`.

```bash
V=.cursor/skills/verify-barba_trasition_prenext/scripts/verify-web.cjs
```

Read `features/README.md` first, then the feature file for the behaviour you are proving.

## Launch

```bash
$V launch --port 4717 --evidence /tmp/verify-barba_trasition_prenext-evidence
```

- Serves the repository root with `python3 -m http.server <port> --bind 127.0.0.1`. Ready means `GET /index.html` returns 200 and contains `barba-wrapper`.
- `file://` makes Barba's page fetch fail; always use the server.

- Options: `--port` (default 4717), `--evidence` (default `/tmp/verify-barba_trasition_prenext-evidence`), `--no-build` (skip the build step and reuse the previous output).
- State (pids, port, evidence dir, HEAD at launch) is written to `${VERIFY_STATE:-/tmp/verify-barba_trasition_prenext-state.json}`. For a parallel run give each run its own `VERIFY_STATE`, port and evidence dir.
- `launch` refuses a port that already answers HTTP and a second launch while the state file's instance is alive. Never drive a server someone else started.

## Doctor

```bash
$V doctor
```

Read-only. Prints JSON and exits non-zero when the instance is not worth driving. Checks: server pid alive; `GET /` is 200; the port is owned by our server (`ss`); HEAD at launch vs HEAD now (relaunch after code changes when the server serves a build). Run it first whenever something looks off.

## Drive

```bash
$V browser goto [PATH]                 # open BASE_URL + PATH (resets any selected iframe)
$V browser click 'CSS'                 # real mouse click at the element's centre
$V browser fill 'CSS' 'text'           # focus, clear, type (inputs)
$V browser select 'CSS' 'value'        # choose an <option>
$V browser press Enter                 # Enter, Escape, Tab, Space, arrows, single keys
$V browser text [CSS]                  # visible text (default body)
$V browser aria [CSS]                  # roles/tags + accessible names
$V browser eval "JS expression"        # evaluate in the page, prints JSON
$V browser frame [CSS]                 # drive inside an <iframe> (default first iframe, same-origin only)
$V browser main                        # back to the top-level page
$V browser viewport 390 844            # resize (phone)
$V browser screenshot NAME             # -> <evidence>/NAME.png
$V browser console                     # console errors / uncaught exceptions so far
$V http GET /some/path                 # plain HTTP against the verification server
```

Stable handles: `a.nav.next`, `a.nav.prev`, `.barba-container[data-prev][data-next]`, the page `h1` inside the container.

Prefer clicking real controls over setting state. Use `browser aria` to find the accessible name before clicking.

## Evidence

```bash
$V evidence NAME.txt "$($V browser text)"
some-command | $V evidence transcript.txt
```

- Evidence goes to the `--evidence` directory (default `/tmp/verify-barba_trasition_prenext-evidence`), outside the run dir, so cleanup keeps it. The build log is saved there as `build.log`; `cleanup` also copies recorded console errors there as `console-errors.jsonl`.
- Proof standard: exercise the real user path (click the button, type in the search box), capture the action and the resulting state (screenshot before + after, plus visible text or a DOM value), and check side effects where there are any.
- Capture the `h1` text, `location.pathname`, and the PREV/NEXT `href`s after each transition, plus screenshots.
- GSAP loads from a CDN; without network the swap still happens but without animation.

## Cleanup

```bash
$V cleanup
```

Stops only the Chrome and server processes recorded by this run's `launch` (plus their children), deletes the run dir under `/tmp`, removes the state file, and reports whether anything is still alive or listening. It never deletes the evidence directory and lists the evidence files that remain. Never kill processes by name (`pkill chrome`, `pkill node`): other runs or agents share the machine.

## Helpers

- `.cursor/skills/verify-barba_trasition_prenext/scripts/verify-web.cjs` — executable Node script, the only helper. Commands: `launch`, `doctor`, `browser <goto|eval|click|click-at|fill|select|press|text|aria|screenshot|frame|main|console|viewport>`, `http`, `evidence`, `cleanup`, `status`.
- `.cursor/skills/verify-barba_trasition_prenext/verify.config.json` — app name, default port, build and serve commands, base path, ready check.
