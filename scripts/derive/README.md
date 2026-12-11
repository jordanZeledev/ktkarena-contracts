# Audit de dérive des enums

L'audit compare le contrat de l'API, ce paquet et les copies d'enums que tiennent les clients. Mobile et
console d'administration recopient leurs enums à la main (décision n° 2 du lancement) : cet audit est
la mesure qui dit si ces copies suivent encore le serveur. Première mesure le 2026-12-10
(`ktkarena-lancement/contrats/2026-12-10-derive-des-enums.md`), rejouée en fin de lancement (CTR-02).

## Rejouer

```sh
# dans chaque dépôt lu : git fetch origin   (la lecture ne le fait pas)
npm run audit:derive
# ou, avec d'autres dépôts ou d'autres refs :
node scripts/derive/run.mjs --out /tmp/derive \
  --api ../ktkarena-api@origin/main --web ../ktkarena-web@origin/master \
  --mobile ../ktkarena-mobile@origin/feat/hig-vague-0-maquettes --admin ../ktkarena-admin@origin/HEAD
```

Par défaut, les dépôts sont les dossiers frères de ce paquet, les refs celles ci-dessus, et les sorties
vont dans `./derive-out/` (ignoré par git). `--sans <client>` saute un client. Les arbres sont lus par
`git ls-tree` et `git cat-file` : aucun checkout, rien n'est écrit dans les dépôts lus. Un passage
complet prend environ 25 s.

## Ce qui sort

| fichier | contenu |
|---|---|
| `api.json`, `paquet.json` | enums extraits de `src/shared/contracts.ts` (api) et de `src/index.ts` (ce paquet, working tree) |
| `decls-<client>.tsv` | copies **déclarées** (union, enum, objet, `Record`, tableau), chacune appariée au symbole api le plus proche : `fichier:ligne`, nom, genre, symbole, `n/N`, valeurs manquantes, valeurs en trop |
| `miroirs-<client>.txt` | fichiers qui citent en littéral au moins 60 % des valeurs d'un symbole (copies implicites) |
| `tableaux.md` | tableau A (un symbole par ligne) et tableau B (un canal WebSocket par ligne) |

Le tableau A ne compte que les unions, enums et objets : les `Record` de libellés et les tableaux
d'options sont des usages, souvent des sous-ensembles voulus. Ils restent dans `decls-<client>.tsv`.

## Critère de fin de lancement

Tableau A sans ❌ ni ⚠️ dans la colonne paquet, tableau B sans 🔴, et chaque ⚠️ client qualifié dans
le fichier de dérive (« sous-ensemble voulu », ou corrigé). Le script ne juge pas : il relève. Un ⚠️
client peut être voulu (un filtre qui n'offre que trois statuts), c'est à la session du client de le dire.

## Limites connues

- L'appariement est heuristique (≥ 50 % des valeurs, au moins 2 en commun). Une copie de 2 valeurs peut
  être rattachée au mauvais symbole ; une copie écrite autrement (valeurs calculées, `z.enum`) n'est pas vue.
- Les fichiers de test (`*.test.ts`, `*.spec.ts`, `__tests__`, `__mocks__`) sont exclus des copies ; le relevé
  des littéraux de canaux (tableau B) n'exclut que `*.test.*` et `*.spec.*`, comme la mesure du 2026-12-10.
- Le tableau B lit `SocketEventMap` dans `src/types/socket.ts` (web, mobile) et les littéraux
  `domaine:action` partout ; un canal construit par concaténation n'est pas vu.

## `symdiff.mjs`

Différence de symboles entre deux versions du contrat, pour écrire une entrée du CHANGELOG. Sort en
code 1 si une valeur ou un symbole a été retiré. Un reclassement entre sous-ensembles sémantiques
sort aussi en 1 (ex. `v1.5.0` → `v1.6.0` : `WALL_BET_RELEASED` quitte `WALL_NOTIFICATION_TYPES_DECLARED_ONLY`) :
c'est voulu, il doit être expliqué dans le CHANGELOG.

```sh
git show v1.6.0:src/index.ts > /tmp/a.ts && node scripts/derive/symdiff.mjs /tmp/a.ts src/index.ts
```
