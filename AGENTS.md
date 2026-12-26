# barba_trasition_prenext agent notes

Static site. See `.cursor/skills/verify-barba_trasition_prenext/SKILL.md`.

## Verification and guardrails

Before claiming a change is done, prove it with `.cursor/skills/verify-barba_trasition_prenext/SKILL.md` (evidence in `/tmp/verify-barba_trasition_prenext-evidence/`).

| Rule | Enforced by |
| --- | --- |
| Relative links between the four pages, CSS and scripts resolve | `node scripts/check-repo.mjs` (localRefs), run in CI |
| Each page's `.barba-container` `data-prev`/`data-next` matches the PREV/NEXT loop (index -> 2 -> 3 -> 4 -> index) | `scripts/check-repo.custom.mjs`, run in CI |
