#!/usr/bin/env node
// Différence de symboles entre deux versions du contrat, pour écrire une entrée du CHANGELOG.
//
//   node scripts/derive/symdiff.mjs <ancien.ts> <nouveau.ts>
//   ex. : git show v1.6.0:src/index.ts > ancien.ts && node scripts/derive/symdiff.mjs ancien.ts src/index.ts
//
// Rend les valeurs ajoutées par symbole existant, les symboles neufs, et les retraits. Code de sortie 1
// s'il y a un retrait : le paquet n'a jamais retiré ni renommé une valeur d'ENUM, mais un reclassement
// entre sous-ensembles sémantiques (v1.5.0 → v1.6.0 : WALL_BET_RELEASED) en est un aussi. Il est voulu
// et doit alors être expliqué dans le CHANGELOG.
// Même extracteur que l'audit (lib.mjs) : clés à tiret, entrées sur une ligne, commentaires sautés.
import { readFileSync } from 'node:fs';
import { extractEnums } from './lib.mjs';

const args = process.argv.slice(2);
if (args.length !== 2) {
  console.error('usage : node scripts/derive/symdiff.mjs <ancien.ts> <nouveau.ts>');
  process.exit(2);
}
const [a, b] = args.map((f) => {
  const e = extractEnums(readFileSync(f, 'utf8'));
  return Object.fromEntries(Object.entries(e).map(([k, v]) => [k, new Set(v)]));
});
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
