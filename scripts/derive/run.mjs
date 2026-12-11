#!/usr/bin/env node
// Rejoue l'audit de dérive des enums (CTR-02) : api ↔ paquet ↔ miroirs web, mobile, admin.
//
//   node scripts/derive/run.mjs [--out <dossier>] [--api <dépôt>@<ref>] [--web <dépôt>@<ref>]
//                               [--mobile <dépôt>@<ref>] [--admin <dépôt>@<ref>] [--sans <client>]
//
// Par défaut, les dépôts sont les dossiers frères de ce paquet (../ktkarena-api, …) et les refs celles
// de production. Les arbres sont lus par git (ls-tree + cat-file) : aucun checkout, aucun fichier
// touché dans les dépôts lus. Faire `git fetch` dans chaque dépôt avant : la lecture ne le fait pas.
//
// Sorties dans --out (par défaut ./derive-out, ignoré par git) :
//   api.json, paquet.json      enums extraits du contrat api et de src/index.ts du paquet
//   decls-<client>.tsv         miroirs déclarés (fichier:ligne, nom, genre, symbole, n/N, manque, en trop)
//   miroirs-<client>.txt       fichiers qui citent ≥ 60 % des valeurs d'un symbole
//   tableaux.md                tableau A (enums) et tableau B (canaux WebSocket)
// Le résumé va sur la sortie standard. Code de sortie 0 : l'audit est un relevé, pas une garde ;
// le critère de fin de lancement se lit dans tableaux.md (voir scripts/derive/README.md).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compare, declsOf, extractEnums, gitShow, mirrorsOf, readGitTree, revParse, socketMapKeys, wsLiterals } from './lib.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(here, '..', '..');
const parent = resolve(pkgRoot, '..');

const cible = {
  api: [join(parent, 'ktkarena-api'), 'origin/main'],
  web: [join(parent, 'ktkarena-web'), 'origin/master'],
  mobile: [join(parent, 'ktkarena-mobile'), 'origin/feat/hig-vague-0-maquettes'],
  admin: [join(parent, 'ktkarena-admin'), 'origin/HEAD'],
};
let out = join(process.cwd(), 'derive-out');
const sans = new Set();
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  const nom = a.slice(2);
  if (a === '--out') out = resolve(argv[++i]);
  else if (a === '--sans') sans.add(argv[++i]);
  else if (a.startsWith('--') && nom in cible) {
    const v = argv[++i];
    const at = v.lastIndexOf('@');
    cible[nom] = at > 0 ? [resolve(v.slice(0, at)), v.slice(at + 1)] : [resolve(v), cible[nom][1]];
  } else {
    console.error(`argument inconnu : ${a}`);
    process.exit(2);
  }
}
mkdirSync(out, { recursive: true });
const ecrire = (f, s) => writeFileSync(join(out, f), s.endsWith('\n') ? s : s + '\n');

// 1. Vérité : contracts.ts de l'api. Paquet : src/index.ts de ce dépôt (working tree).
const [apiRepo, apiRef] = cible.api;
const apiSha = revParse(apiRepo, apiRef);
const api = extractEnums(gitShow(apiRepo, apiRef, 'src/shared/contracts.ts'));
const version = JSON.parse(readFileSync(join(pkgRoot, 'package.json'), 'utf8')).version;
const pkg = extractEnums(readFileSync(join(pkgRoot, 'src', 'index.ts'), 'utf8'));
ecrire('api.json', JSON.stringify(api, null, 1));
ecrire('paquet.json', JSON.stringify(pkg, null, 1));
const cmp = compare(api, pkg, `paquet v${version}`);
console.log(`api ${apiRef} (${apiSha}) → paquet v${version} : ${cmp.identiques}/${cmp.total} symboles identiques`);
for (const l of cmp.lignes) console.log(`  ${l}`);

// 2. Clients : arbres src/ lus par git, miroirs déclarés et implicites.
const clients = {};
for (const nom of ['web', 'mobile', 'admin']) {
  if (sans.has(nom)) continue;
  const [repo, ref] = cible[nom];
  const texts = readGitTree(repo, ref, 'src');
  const decls = declsOf(api, texts);
  const miroirs = mirrorsOf(api, texts);
  clients[nom] = { ref, sha: revParse(repo, ref), texts, decls };
  ecrire(`decls-${nom}.tsv`, decls.map((r) => r.join('\t')).join('\n'));
  ecrire(
    `miroirs-${nom}.txt`,
    Object.entries(miroirs)
      .map(([sym, arr]) => [`## ${sym} (${api[sym].length})`, ...arr.sort((a, b) => b.has - a.has).map((r) => `  ${r.f}  ${r.has}/${r.of}${r.missing.length ? '  MANQUE: ' + r.missing.join(',') : ''}`)].join('\n'))
      .join('\n'),
  );
  const incomplets = decls.filter((r) => ['union', 'enum', 'objet'].includes(r[2]) && r[5]).length;
  console.log(`${nom} ${ref} (${clients[nom].sha}) : ${texts.length} fichiers, ${decls.length} miroirs déclarés, dont ${incomplets} union/enum/objet incomplets`);
}

// 3. Tableau A : un symbole api par ligne. Seuls les miroirs union/enum/objet comptent ; les Record de
//    libellés et les tableaux d'options sont des usages (souvent des sous-ensembles voulus).
const cellule = (nom, sym) => {
  if (!clients[nom]) return 'non lu';
  const rows = clients[nom].decls.filter((r) => r[3] === sym && ['union', 'enum', 'objet'].includes(r[2]));
  if (!rows.length) return '—';
  return rows
    .map((r) => {
      const m = r[5] ? r[5].split(',') : [];
      return `\`${r[0]}\` ${r[4]}${m.length ? ` ⚠️ manque ${m.slice(0, 6).join(', ')}${m.length > 6 ? '…' : ''}` : ' ✅'}`;
    })
    .join('<br>');
};
const ent = (nom) => (clients[nom] ? `\`${clients[nom].sha}\`` : 'non lu');
const A = [
  `| Symbole | api \`${apiSha}\` (vérité) | paquet \`v${version}\` | web ${ent('web')} : miroir | mobile ${ent('mobile')} : miroir | admin ${ent('admin')} : miroir |`,
  '|---|---|---|---|---|---|',
];
for (const [sym, vals] of Object.entries(api)) {
  if (['WsEvent', 'WsClientEvent'].includes(sym)) continue;
  const fn = vals[0] === '<function>';
  const p = pkg[sym];
  let pc;
  if (!p) pc = '❌ absent';
  else if (fn) pc = '✅';
  else {
    const miss = vals.filter((v) => !p.includes(v));
    pc = miss.length ? `⚠️ ${p.length}/${vals.length}, manque ${miss.join(', ')}` : `✅ ${p.length}`;
  }
  A.push(`| \`${sym}\` | ${fn ? 'fonction' : vals.length} | ${pc} | ${fn ? '—' : cellule('web', sym)} | ${fn ? '—' : cellule('mobile', sym)} | ${fn ? '—' : cellule('admin', sym)} |`);
}

// 4. Tableau B : canaux WebSocket. Clés de SocketEventMap (web, mobile) et littéraux `domaine:action`.
const carte = Object.fromEntries(Object.entries(clients).map(([n, c]) => [n, socketMapKeys(c.texts)]));
const lit = Object.fromEntries(Object.entries(clients).map(([n, c]) => [n, wsLiterals(c.texts)]));
const marque = (nom, ch, s2c) => {
  if (!clients[nom]) return 'non lu';
  if (s2c && carte[nom]?.has(ch)) return '✅ déclaré';
  return lit[nom].has(ch) ? '◐ littéral' : '—';
};
const B = [
  `| Canal | sens | api | paquet \`v${version}\` | web | mobile | admin |`,
  '|---|---|---|---|---|---|---|',
];
for (const [k, sens] of [['WsEvent', 'S→C'], ['WsClientEvent', 'C→S']])
  for (const ch of api[k] ?? [])
    B.push(`| \`${ch}\` | ${sens} | ✅ | ${(pkg[k] ?? []).includes(ch) ? '✅' : '❌ absent'} | ${marque('web', ch, sens === 'S→C')} | ${marque('mobile', ch, sens === 'S→C')} | ${marque('admin', ch, false)} |`);
let fantomes = 0;
for (const nom of ['web', 'mobile']) {
  for (const ch of carte[nom] ?? []) {
    if ((api.WsEvent ?? []).includes(ch)) continue;
    fantomes++;
    B.push(`| \`${ch}\` | S→C | ❌ **jamais déclaré ni émis** | — | ${nom === 'web' ? '🔴 déclaré' : '—'} | ${nom === 'mobile' ? '🔴 déclaré' : '—'} | — |`);
  }
}

ecrire(
  'tableaux.md',
  [
    `# Audit de dérive — api \`${apiRef}\` \`${apiSha}\`, paquet \`v${version}\``,
    '',
    '## A — enums',
    '',
    ...A,
    '',
    '## B — canaux WebSocket',
    '',
    ...B,
  ].join('\n'),
);
const pkgEcarts = A.slice(2).filter((l) => /❌|⚠️/.test(l.split('|')[3])).length;
console.log(`tableau A : ${A.length - 2} symboles, ${pkgEcarts} en écart côté paquet ; tableau B : ${B.length - 2} canaux, ${fantomes} 🔴`);
console.log(`sorties : ${out}`);
