#!/usr/bin/env node
// Rejoue l'audit de dérive des enums (CTR-02) : api ↔ paquet ↔ miroirs web, mobile, admin.
//
//   node scripts/derive/run.mjs [--out <dossier>] [--api <dépôt>@<ref>] [--web <dépôt>@<ref>]
//                               [--mobile <dépôt>@<ref>] [--admin <dépôt>@<ref>] [--sans <client>]
//
// Par défaut, les dépôts sont les dossiers frères de ce paquet (../ktkarena-api, …) et les refs celles
// de `cible` ci-dessous. Chaque ref est résolue UNE fois en sha, puis tout est lu sur ce sha par git
// (ls-tree + cat-file) : aucun checkout, rien n'est écrit dans les dépôts lus, et un `git fetch`
// concurrent ne mélange pas deux états. Faire `git fetch` dans chaque dépôt avant : la lecture ne le fait pas.
//
// Sorties dans --out (par défaut <racine du paquet>/derive-out, ignoré par git) :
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
const CLIENTS = ['web', 'mobile', 'admin'];
const stop = (msg) => {
  console.error(msg);
  process.exit(2);
};
let out = join(pkgRoot, 'derive-out');
const sans = new Set();
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  const nom = a.slice(2);
  const valeur = () => {
    const v = argv[++i];
    if (v === undefined || v.startsWith('--')) stop(`${a} attend une valeur`);
    return v;
  };
  if (a === '--out') out = resolve(valeur());
  else if (a === '--sans') {
    const c = valeur();
    if (!CLIENTS.includes(c)) stop(`--sans : client inconnu « ${c} » (attendu : ${CLIENTS.join(', ')})`);
    sans.add(c);
  } else if (a.startsWith('--') && nom in cible) {
    // <dépôt>@<ref> : la ref suit le DERNIER @ ; sans @, la ref par défaut est gardée.
    const v = valeur();
    const at = v.lastIndexOf('@');
    cible[nom] = at > 0 ? [resolve(v.slice(0, at)), v.slice(at + 1)] : [resolve(v), cible[nom][1]];
  } else stop(`argument inconnu : ${a}`);
}
const resoudre = (nom) => {
  const [repo, ref] = cible[nom];
  try {
    return revParse(repo, ref);
  } catch {
    stop(`${nom} : ref introuvable « ${ref} » dans ${repo} (git fetch ?)`);
  }
};
mkdirSync(out, { recursive: true });
const ecrire = (f, s) => writeFileSync(join(out, f), s.endsWith('\n') ? s : s + '\n');
const court = (sha) => sha.slice(0, 9);

// 1. Vérité : contracts.ts de l'api. Paquet : src/index.ts de ce dépôt (working tree).
const [apiRepo, apiRef] = cible.api;
const apiSha = resoudre('api');
const api = extractEnums(gitShow(apiRepo, apiSha, 'src/shared/contracts.ts'));
const version = JSON.parse(readFileSync(join(pkgRoot, 'package.json'), 'utf8')).version;
const pkg = extractEnums(readFileSync(join(pkgRoot, 'src', 'index.ts'), 'utf8'));
ecrire('api.json', JSON.stringify(api, null, 1));
ecrire('paquet.json', JSON.stringify(pkg, null, 1));
const cmp = compare(api, pkg, `paquet v${version}`);
console.log(`api ${apiRef} (${court(apiSha)}) → paquet v${version} : ${cmp.identiques}/${cmp.total} symboles identiques`);
for (const l of cmp.lignes) console.log(`  ${l}`);

// 2. Clients : arbres src/ lus par git sur un sha figé, miroirs déclarés et implicites.
const clients = {};
for (const nom of CLIENTS) {
  if (sans.has(nom)) continue;
  const [repo, ref] = cible[nom];
  const sha = resoudre(nom);
  const texts = readGitTree(repo, sha, 'src');
  const decls = declsOf(api, texts);
  const miroirs = mirrorsOf(api, texts);
  clients[nom] = { ref, sha, texts, decls };
  ecrire(`decls-${nom}.tsv`, decls.map((r) => r.join('\t')).join('\n'));
  ecrire(
    `miroirs-${nom}.txt`,
    Object.entries(miroirs)
      .map(([sym, arr]) => [`## ${sym} (${api[sym].length})`, ...arr.sort((a, b) => b.has - a.has).map((r) => `  ${r.f}  ${r.has}/${r.of}${r.missing.length ? '  MANQUE: ' + r.missing.join(',') : ''}`)].join('\n'))
      .join('\n'),
  );
  const incomplets = decls.filter((r) => ['union', 'enum', 'objet'].includes(r[2]) && r[5]).length;
  console.log(`${nom} ${ref} (${court(sha)}) : ${texts.length} fichiers, ${decls.length} miroirs déclarés, dont ${incomplets} union/enum/objet incomplets`);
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
const ent = (nom) => (clients[nom] ? `\`${court(clients[nom].sha)}\`` : 'non lu');
const A = [
  `| Symbole | api \`${court(apiSha)}\` (vérité) | paquet \`v${version}\` | web ${ent('web')} : miroir | mobile ${ent('mobile')} : miroir | admin ${ent('admin')} : miroir |`,
  '|---|---|---|---|---|---|',
];
let ecartsPaquet = 0;
for (const [sym, vals] of Object.entries(api)) {
  if (['WsEvent', 'WsClientEvent'].includes(sym)) continue;
  const fn = vals[0] === '<function>';
  const p = pkg[sym];
  let pc;
  if (!p) pc = '❌ absent';
  else if (fn) pc = p[0] === '<function>' ? '✅' : '⚠️ pas une fonction';
  else {
    const manque = vals.filter((v) => !p.includes(v));
    const trop = p.filter((v) => !vals.includes(v));
    pc = manque.length || trop.length
      ? `⚠️ ${p.length}/${vals.length}${manque.length ? `, manque ${manque.join(', ')}` : ''}${trop.length ? `, en trop ${trop.join(', ')}` : ''}`
      : `✅ ${p.length}`;
  }
  if (/❌|⚠️/.test(pc)) ecartsPaquet++;
  A.push(`| \`${sym}\` | ${fn ? 'fonction' : vals.length} | ${pc} | ${fn ? '—' : cellule('web', sym)} | ${fn ? '—' : cellule('mobile', sym)} | ${fn ? '—' : cellule('admin', sym)} |`);
}
for (const sym of Object.keys(pkg)) {
  if (sym in api) continue;
  ecartsPaquet++;
  A.push(`| \`${sym}\` | ❌ absent de l'api | ⚠️ paquet seulement | — | — | — |`);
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
for (const [k, sens] of [['WsEvent', 'S→C'], ['WsClientEvent', 'C→S']]) {
  for (const ch of api[k] ?? []) {
    const dansPaquet = (pkg[k] ?? []).includes(ch);
    if (!dansPaquet) ecartsPaquet++;
    B.push(`| \`${ch}\` | ${sens} | ✅ | ${dansPaquet ? '✅' : '❌ absent'} | ${marque('web', ch, sens === 'S→C')} | ${marque('mobile', ch, sens === 'S→C')} | ${marque('admin', ch, false)} |`);
  }
  for (const ch of pkg[k] ?? []) {
    if ((api[k] ?? []).includes(ch)) continue;
    ecartsPaquet++;
    B.push(`| \`${ch}\` | ${sens} | ❌ absent | ⚠️ paquet seulement | — | — | — |`);
  }
}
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
    `# Audit de dérive — api \`${apiRef}\` \`${court(apiSha)}\`, paquet \`v${version}\``,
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
const lus = Object.keys(clients);
console.log(
  `écarts côté paquet (tableaux A et B) : ${ecartsPaquet} ; canaux 🔴 : ${fantomes}` +
    (lus.includes('web') || lus.includes('mobile') ? '' : ' (ni web ni mobile lus : 0 n\'est pas une mesure)'),
);
console.log(`sorties : ${out}`);
