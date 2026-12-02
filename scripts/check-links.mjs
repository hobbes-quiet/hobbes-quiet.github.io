// Crawls dist/ and verifies every internal href/src resolves to a file.
import { readdirSync, statSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const dist = 'dist', base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let bad = 0, n = 0;
for (const f of walk(dist).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    let u = m[1];
    if (/^(https?:|mailto:|data:|\/\/)/.test(u)) continue;
    if (u.startsWith(base + '/')) u = u.slice(base.length); else if (base) { console.log('NO BASE', f, u); bad++; continue; }
    const p = join(dist, u);
    n++;
    if (!(existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html'))))) { console.log('BROKEN', f, m[1]); bad++; }
  }
}
console.log(`checked ${n} links, ${bad} broken`);
process.exit(bad ? 1 : 0);
