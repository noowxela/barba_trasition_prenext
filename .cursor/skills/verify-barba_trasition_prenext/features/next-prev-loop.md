# NEXT / PREV loop

A visitor clicks NEXT or PREV to slide to the neighbouring page without a full reload; the loop wraps from 4 back to index.

## Sub-features

- `next-forward` moves index -> 2 -> 3 -> 4 -> index.
- `prev-backward` moves index -> 4.
- `nav-href-sync` updates PREV/NEXT hrefs after each swap.

## How to get to it (user POV)

- Open `/index.html` (or `/`) and click `NEXT` on the right or `PREV` on the left.

## Driving it with verify-web

- `$V browser goto /index.html`; `$V browser text h1` is `This is a title.`; screenshot `loop-01-index`.
- `$V browser click 'a.nav.next' --wait 1500`; `$V browser text h1` is `Flowers, Why not?`; `$V browser eval "location.pathname"` ends with `/2.html`; `$V browser eval "[document.querySelector('a.nav.prev').getAttribute('href'), document.querySelector('a.nav.next').getAttribute('href')]"` is `["index.html","3.html"]`.
- Repeat NEXT to reach `The sky.`, `ROAD + ICE`, then `This is a title.` again. Screenshot each step.

## Gotchas

- The slide takes ~0.6s; wait ~1.5s after each click before reading the `h1`.
- During the transition two `.barba-container`s exist briefly; read after the wait.
