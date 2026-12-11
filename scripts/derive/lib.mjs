// Audit de dérive des enums : api ↔ paquet ↔ miroirs des clients (CTR-02).
// Fonctions pures + lecture d'un arbre git sans checkout. Aucune dépendance.
import { execFileSync } from 'node:child_process';

const norm = (t) => t.replace(/\r\n/g, '\n');
const isTest = (p) => /\.(test|spec)\.tsx?$/.test(p) || p.includes('__tests__') || p.includes('__mocks__');

/**
 * Lit les fichiers .ts/.tsx d'un dossier d'un dépôt à une ref, sans toucher au working tree.
 * Rend [[chemin relatif au dépôt, texte LF]].
 */
export function readGitTree(repo, ref, dir = 'src') {
  const ls = execFileSync('git', ['-C', repo, 'ls-tree', '-r', '-z', '--name-only', ref, '--', dir], {
    maxBuffer: 64 << 20,
  }).toString('utf8');
  const names = ls.split('\0').filter((n) => /\.(ts|tsx)$/.test(n));
  if (!names.length) return [];
  const input = names.map((n) => `${ref}:${n}`).join('\n') + '\n';
  const buf = execFileSync('git', ['-C', repo, 'cat-file', '--batch'], { input, maxBuffer: 1 << 30 });
  const out = [];
  let pos = 0;
  for (const n of names) {
    const nl = buf.indexOf(10, pos);
    const header = buf.toString('utf8', pos, nl);
    const m = header.match(/^\S+ blob (\d+)$/);
    if (!m) throw new Error(`${repo} ${ref}:${n} → ${header}`);
    const size = Number(m[1]);
    out.push([n, norm(buf.toString('utf8', nl + 1, nl + 1 + size))]);
    pos = nl + 1 + size + 1;
  }
  return out;
}

/**
 * Sha complet du commit d'une ref. À résoudre UNE fois, puis tout lire sur ce sha : un `git fetch`
 * concurrent peut déplacer la ref entre deux lectures.
 */
export const revParse = (repo, ref) =>
  execFileSync('git', ['-C', repo, 'rev-parse', '--verify', '--quiet', `${ref}^{commit}`]).toString('utf8').trim();

/** Retire les commentaires `/* … *\/` et `// …` (les valeurs ne sont jamais lues dans un commentaire). */
const sansCommentaires = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
// Un membre d'union, précédé d'éventuels blancs et commentaires.
const MEMBRE = String.raw`(?:(?:\s|\/\*[\s\S]*?\*\/|\/\/[^\n]*)*\|?\s*(?:'[^'\n]+'|"[^"\n]+"))`;

/** Contenu d'un fichier d'un dépôt à une ref (LF). */
export const gitShow = (repo, ref, path) =>
  norm(execFileSync('git', ['-C', repo, 'show', `${ref}:${path}`], { maxBuffer: 64 << 20 }).toString('utf8'));

/**
 * Enums d'un fichier de contrat : objets `as const`, `enum`, tableaux `as const`, unions de littéraux,
 * fonctions et fonctions fléchées exportées (marquées '<function>'). Rend { symbole: [valeurs] }.
 * Une clé peut contenir `-`, `:` ou `.` (`'cascade-bet'`, `'bet:matched'`) ; une entrée peut tenir sur une
 * ligne (`{ A: 'A', B: 'B' }`).
 */
export function extractEnums(src0) {
  const src = norm(src0);
  const out = {};
  const objRe = /export\s+(?:const\s+(\w+)\s*(?::[^=]+)?=\s*\{|enum\s+(\w+)\s*\{)([\s\S]*?)\n\}/g;
  for (const m of src.matchAll(objRe)) {
    const vals = [];
    for (const v of sansCommentaires(m[3]).matchAll(/(?:^|,)\s*['"]?([\w:.-]+)['"]?\s*[:=]\s*['"]([^'"]+)['"]/gm)) vals.push(v[2]);
    if (vals.length) out[m[1] || m[2]] = vals;
  }
  const arrRe = /export\s+const\s+(\w+)\s*(?::[^=]+)?=\s*\[([\s\S]*?)\]/g;
  for (const m of src.matchAll(arrRe)) {
    const vals = [];
    for (const v of sansCommentaires(m[2]).matchAll(/(?:\w+\.(\w+)|['"]([^'"]+)['"])/g)) vals.push(v[1] || v[2]);
    if (vals.length && !out[m[1]]) out[m[1]] = vals;
  }
  const unionRe = new RegExp(String.raw`export\s+type\s+(\w+)\s*=\s*(${MEMBRE}+)\s*;`, 'g');
  for (const m of src.matchAll(unionRe)) {
    const vals = [...sansCommentaires(m[2]).matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1]);
    if (vals.length && !out[m[1]]) out[m[1]] = vals;
  }
  for (const m of src.matchAll(/export\s+function\s+(\w+)/g)) out[m[1]] = ['<function>'];
  for (const m of src.matchAll(/export\s+const\s+(\w+)\s*(?::[^=]+)?=\s*(?:async\s+)?\([^)]*\)\s*(?::[^=]+)?=>/g)) out[m[1]] = ['<function>'];
  return out;
}

/** Compare deux extractions. Rend { total, identiques, lignes[] }. */
export function compare(a, b, label = 'autre') {
  let same = 0;
  const rows = [];
  for (const k of Object.keys(a)) {
    if (!(k in b)) { rows.push(`ABSENT  ${k} (${a[k].length}) : ${a[k].join(', ')}`); continue; }
    const miss = a[k].filter((v) => !b[k].includes(v));
    const extra = b[k].filter((v) => !a[k].includes(v));
    if (miss.length || extra.length) rows.push(`ECART   ${k} : manque [${miss.join(', ')}]${extra.length ? ` en trop [${extra.join(', ')}]` : ''}`);
    else same++;
  }
  for (const k of Object.keys(b)) if (!(k in a)) rows.push(`EN_TROP ${k} (${label} seulement)`);
  return { total: Object.keys(a).length, identiques: same, lignes: rows };
}

const lineOf = (t, i) => t.slice(0, i).split('\n').length;

/**
 * Miroirs DÉCLARÉS dans un arbre client (unions, enums, objets, Record, tableaux), chacun apparié au
 * symbole api le plus proche : au moins 2 valeurs en commun, et au moins 50 % des valeurs de la COPIE
 * présentes dans le symbole. Les commentaires au milieu d'une union sont sautés.
 * Rend des lignes [fichier:ligne, nom, genre, symbole api, n/N, manque, en trop].
 */
export function declsOf(api, texts) {
  const apiSets = Object.entries(api)
    .filter(([, v]) => v[0] !== '<function>' && v.length >= 2)
    .map(([k, v]) => [k, new Set(v)]);
  const out = [];
  for (const [rel, t] of texts) {
    if (isTest(rel)) continue;
    const decls = [];
    for (const m of t.matchAll(new RegExp(String.raw`type\s+(\w+)\s*=\s*(${MEMBRE}+)`, 'g')))
      decls.push([m[1], 'union', [...sansCommentaires(m[2]).matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1]), m.index]);
    for (const m of t.matchAll(/enum\s+(\w+)\s*\{([^}]*)\}/g))
      decls.push([m[1], 'enum', [...m[2].matchAll(/=\s*['"]([^'"]+)['"]/g)].map((x) => x[1]), m.index]);
    // objet / Record : les VALEURS chaînes si elles ressemblent à des canaux (clé ≠ valeur), sinon les CLÉS
    for (const m of t.matchAll(/const\s+(\w+)\s*(?::\s*([^=]+))?=\s*\{([\s\S]*?)\n\}/g)) {
      const kv = [...m[3].matchAll(/^\s{2}['"]?([\w:.-]+)['"]?\s*:\s*(?:['"]([^'"\n]+)['"])?/gm)];
      if (kv.length < 2) continue;
      const isRecord = /Record</.test(m[2] || '');
      const vals = kv.every((x) => x[2]) && kv.filter((x) => x[1] === x[2]).length < kv.length / 2 && kv.some((x) => /[:_]/.test(x[2])) && !isRecord
        ? kv.map((x) => x[2]) : kv.map((x) => x[1]);
      decls.push([m[1], isRecord ? 'Record' : 'objet', vals, m.index]);
    }
    for (const m of t.matchAll(/const\s+(\w+)\s*(?::[^=]+)?=\s*(?:new Set(?:<[^>]+>)?\()?\[([^\]]*)\]/g)) {
      const vals = [...m[2].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1]);
      if (vals.length >= 2) decls.push([m[1], 'tableau', vals, m.index]);
    }
    for (const [name, kind, vals0, idx] of decls) {
      const vals = [...new Set(vals0)];
      if (vals.length < 2) continue;
      let best = null;
      for (const [k, s] of apiSets) {
        const common = vals.filter((v) => s.has(v)).length;
        if (common < 2) continue;
        const score = common / vals.length + common / s.size / 10;
        if (common / vals.length >= 0.5 && (!best || score > best.score)) best = { k, s, common, score };
      }
      if (!best) continue;
      const missing = [...best.s].filter((v) => !vals.includes(v));
      const extra = vals.filter((v) => !best.s.has(v));
      out.push([`${rel}:${lineOf(t, idx)}`, name, kind, best.k, `${best.common}/${best.s.size}`, missing.join(','), extra.join(',')]);
    }
  }
  return out.sort((x, y) => (x.join('\t') < y.join('\t') ? -1 : 1));
}

/**
 * Miroirs IMPLICITES : fichiers qui citent en littéral au moins 60 % (min 2) des valeurs d'un symbole.
 * Rend { symbole: [{ f, has, of, missing }] }.
 */
export function mirrorsOf(api, texts) {
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const res = {};
  const re = new Map();
  const motif = (v) => {
    if (!re.has(v)) re.set(v, new RegExp(`['"\`]${esc(v)}['"\`]|^\\s*${esc(v)}\\s*[:=?]`, 'm'));
    return re.get(v);
  };
  const lus = texts.filter(([f]) => !isTest(f));
  for (const [sym, vals] of Object.entries(api)) {
    if (vals[0] === '<function>' || vals.length < 2) continue;
    const uniq = [...new Set(vals)];
    for (const [f, t] of lus) {
      // filtre rapide : au moins 2 valeurs présentes telles quelles avant les expressions régulières
      let n = 0;
      for (const v of uniq) if (t.includes(v) && ++n >= 2) break;
      if (n < 2) continue;
      const has = uniq.filter((v) => motif(v).test(t));
      if (has.length >= 2 && has.length / uniq.length >= 0.6)
        (res[sym] ||= []).push({ f, has: has.length, of: uniq.length, missing: uniq.filter((v) => !has.includes(v)) });
    }
  }
  return res;
}

/** Clés de `export interface SocketEventMap { 'canal': … }` dans src/types/socket.ts, ou null. */
export function socketMapKeys(texts) {
  const s = texts.find(([p]) => p === 'src/types/socket.ts');
  if (!s) return null;
  const m = s[1].match(/export interface SocketEventMap \{([\s\S]*?)\n\}/);
  return new Set(m ? [...m[1].matchAll(/^\s*'([^']+)'\s*:/gm)].map((x) => x[1]) : []);
}

/** Littéraux de forme `domaine:action` hors tests (canaux WebSocket cités en dur). */
export function wsLiterals(texts) {
  const out = new Set();
  for (const [p, t] of texts) {
    if (/\.(test|spec)\./.test(p)) continue;
    for (const m of t.matchAll(/['"`]([a-z_]+:[a-z_-]+)['"`]/g)) out.add(m[1]);
  }
  return out;
}
