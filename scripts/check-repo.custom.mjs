// barba: the PREV/NEXT loop must be consistent across the four pages.
import fs from 'node:fs';
export default function ({ err }) {
  const loop = { 'index.html': ['4.html', '2.html'], '2.html': ['index.html', '3.html'], '3.html': ['2.html', '4.html'], '4.html': ['3.html', 'index.html'] };
  for (const [f, [prev, next]] of Object.entries(loop)) {
    if (!fs.existsSync(f)) { err(f, 'page missing'); continue; }
    const t = fs.readFileSync(f, 'utf8');
    const dp = (t.match(/data-prev="([^"]+)"/) || [])[1], dn = (t.match(/data-next="([^"]+)"/) || [])[1];
    if (dp !== prev) err(f, `data-prev is "${dp}", expected "${prev}"`);
    if (dn !== next) err(f, `data-next is "${dn}", expected "${next}"`);
  }
}
