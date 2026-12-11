#!/usr/bin/env node
// Différence de symboles entre deux versions du contrat, pour écrire une entrée du CHANGELOG.
//
//   node scripts/derive/symdiff.mjs <ancien.ts> <nouveau.ts>
//   ex. : git show v1.6.0:src/index.ts > /tmp/a.ts && node scripts/derive/symdiff.mjs /tmp/a.ts src/index.ts
//
// Rend : les valeurs ajoutées par symbole existant, les symboles neufs, et les retraits (qui doivent
// rester vides : le paquet n'a jamais retiré ni renommé une valeur d'enum, voir CHANGELOG).
import { readFileSync } from 'node:fs';

const parse = (f) => {
  const t = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  const m = {};
  for (const x of t.matchAll(/export const (\w+) = ([[{])([\s\S]*?)[\]}] as const;/g))
    m[x[1]] = new Set([...x[3].matchAll(/^\s*(?:'([^']+)'|(\w+(?:\.\w+)?))\s*[:,]/gm)].map((y) => y[1] ?? y[2]));
  return m;
};
const args = process.argv.slice(2);
if (args.length !== 2) {
  console.error('usage : node scripts/derive/symdiff.mjs <ancien.ts> <nouveau.ts>');
  process.exit(2);
}
const [a, b] = args.map(parse);
const neufs = Object.keys(b).filter((k) => !a[k]);
let ajouts = 0;
let touches = 0;
const retraits = [];
for (const k of Object.keys(b)) {
  if (!a[k]) continue;
  const plus = [...b[k]].filter((v) => !a[k].has(v));
  if (plus.length) {
    touches++;
    ajouts += plus.length;
    console.log(`+ ${k} ${plus.join(' ')}`);
  }
  const moins = [...a[k]].filter((v) => !b[k].has(v));
  if (moins.length) retraits.push(`${k}: ${moins.join(' ')}`);
}
for (const k of Object.keys(a)) if (!b[k]) retraits.push(`${k} (symbole entier)`);
console.log(`symboles neufs : ${neufs.length}${neufs.length ? ' — ' + neufs.join(' ') : ''}`);
console.log(`valeurs ajoutées : ${ajouts} dans ${touches} symboles existants`);
console.log(`retraits : ${retraits.length ? retraits.join(' ; ') : 'aucun'}`);
process.exit(retraits.length ? 1 : 0);
