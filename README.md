# @ktk/contracts

Package partagé d'enums et types publiés par `ktkarena-api` pour les clients KTKArena. Seul `ktkarena-web` l'importe en production ; le mobile et la console s'y confrontent (voir « Migration des clients existants »).

**Source de vérité :** `ktkarena-api/src/shared/contracts.ts`, généré par `npm run generate:contracts` dans le dépôt API à partir de cinq sources : `prisma/schema.prisma`, `src/modules/websocket/websocket.types.ts`, `src/shared/bet-origin.type.ts`, `src/shared/group-settings.constants.ts` et `src/shared/served-values.constants.ts` (ces trois dernières ne sont pas des enums Prisma).

## Pourquoi ce package

Ce paquet publie, sous un tag git, le contrat que l'API génère (`ktkarena-api/src/shared/contracts.ts`). Il est consommé par `ktkarena-web`. Le mobile et la console recopient leurs enums à la main et les confrontent à ce contenu (voir « Migration des clients existants »).

## Consommation

### En local (développement) — via `file:`

Pour essayer un contrat non publié depuis un dossier frère. **Ne jamais committer cette forme** : aucun
client ne l'utilise, et elle casse les builds qui n'ont que le dépôt (EAS, Vercel). Dans le
`package.json` du client :

```json
"dependencies": {
  "@ktk/contracts": "file:../ktkarena-contracts"
}
```

### En CI / production — via dépendance git (recommandé)

1. Le dépôt est initialisé et poussé sur
   `github.com/jordanZeledev/ktkarena-contracts`.

   > ⚠️ **Ce dépôt est PUBLIC, et c'est un choix assumé (2026-08-31).** Cette ligne disait
   > « le pousser (privé) » jusqu'à cette date, alors que le dépôt était public depuis l'origine :
   > la doc affirmait le contraire de la réalité, ce qui est précisément la situation où l'on
   > finit par committer un secret « puisque c'est privé ».
   >
   > Décision : **rester public**, pour trois raisons mesurées. Le contenu est non sensible
   > (des enums — aucune clé, aucune URL à credentials ; l'historique complet, 5 commits, a été
   > scanné le 2026-08-31 : zéro secret). Passer en privé casserait `npm ci` de `ktkarena-web`
   > (son lockfile résout en `git+ssh://`) et ses builds Vercel tant qu'une deploy key ou un PAT
   > ne serait pas configuré. Et les minutes GitHub Actions sont gratuites sur un dépôt public,
   > facturées sur un privé — c'est ce qui rend une CI possible ici.
   >
   > ⚠️ `"private": true` dans `package.json` ne dit **rien** de la visibilité GitHub : il empêche
   > seulement une publication npm accidentelle. Ne pas le lire comme une garantie de
   > confidentialité.
   >
   > **Conséquence à tenir :** ne jamais committer ici quoi que ce soit qu'on ne publierait pas.
2. Dans les clients :
   ```json
   "@ktk/contracts": "github:jordanZeledev/ktkarena-contracts#vX.Y.Z"
   ```
3. Le `prepare` script compile automatiquement `dist/` à l'installation.

### ⚠️ Bumper un client — `npm install` seul NE SUFFIT PAS

**Mesuré le 2026-08-31, sur un banc neuf.** Changer la ref dans le `package.json` du client puis
lancer `npm install` **ne fait rien** : npm considère la contrainte satisfaite par l'entrée du
lockfile et garde le SHA résolu précédemment.

```bash
# package.json : #v1.3.0 → #v1.4.0, puis :
npm install
#   version reçue : 1.3.0        ← inchangée
#   lock SHA      : e89b90b…     ← inchangé
#   dist/         : pas de version.js   ← le nouveau point d'entrée manque
```

**Ce qui fonctionne :**

```bash
npm update @ktk/contracts
# ou, équivalent :
npm install "github:jordanZeledev/ktkarena-contracts#vX.Y.Z"
```

**Vérifier ensuite — quatre points, pas un.** Un `npm install` silencieux n'est pas une preuve
d'installation :

| à vérifier | comment |
| --- | --- |
| la ref | `package.json` du client |
| le SHA résolu | entrée `node_modules/@ktk/contracts` du lockfile |
| ce qui est sur disque | `ls node_modules/@ktk/contracts/dist/` |
| ce que le code lit | `CONTRACTS_VERSION` importé de `@ktk/contracts/version` |

> Le dernier est le seul qui prouve quelque chose à l'exécution :
> ```ts
> import { CONTRACTS_VERSION } from '@ktk/contracts/version';
> expect(CONTRACTS_VERSION).toBe('1.7.0'); // la version que TON package.json épingle : échoue quand l'installé diverge
> ```

## Flux de mise à jour

1. Modifier l'une des cinq sources (voir en tête) dans `ktkarena-api`.
2. `npm run generate:contracts` dans l'API.
3. Copier `ktkarena-api/src/shared/contracts.ts` → `ktkarena-contracts/src/index.ts` (conserver
   l'en-tête de ce fichier).
4. **`npm run verify:receivable -- src/index.ts --ledger <ktkarena-api/scripts/contracts-ledger.json>`**
   — doit être vert AVANT le commit. Il vérifie que le contrat entrant compile sous le `tsconfig`
   de ce dépôt **et** que son empreinte de corps est bien celle acquittée par l'API.
5. Bump `version` dans `package.json` **et** `CONTRACTS_VERSION` dans `src/version.ts` — les deux,
   `verify:receivable` échoue sinon. Puis commit + tag.
6. Mettre à jour la ref dans les clients (voir l'encadré ci-dessus — `npm update`, pas
   `npm install`).

**TODO (recommandé) :** ajouter un script `sync:contracts` côté API qui fait l'étape 3
automatiquement. Les gardes de l'étape 4 existent, la copie de l'étape 3 reste humaine.

## Migration des clients existants

> ⚠️ **État mesuré le 2026-12-10** (audit de dérive du lancement,
> `ktkarena-lancement/contrats/2026-12-10-derive-des-enums.md`). Un seul consommateur sur trois importe
> le paquet en production, et c'est une **décision** (n° 2 du lancement), pas un oubli.

- `ktkarena-web` : **consomme réellement le paquet**, via une dépendance **git** —
  `github:jordanZeledev/ktkarena-contracts#v1.6.0` (PR web #246, lockfile résolu sur `c2eb37a`).
  Monte en `v1.7.0` en changeant la ref `#v1.6.0` → `#v1.7.0` **puis** `npm update @ktk/contracts`
  (ou `npm install "github:jordanZeledev/ktkarena-contracts#v1.7.0"`), avec l'entrée `KLASH_THEME`
  de `ITEM_TYPE_CONFIG` (`src/types/shop.ts`) dans la même PR (voir CHANGELOG).
- `ktkarena-admin` : **ne l'importe pas en production**. Ses enums sont recopiés à la main (une
  trentaine de types dans une vingtaine de fichiers). Décision n° 2 : ils seront confrontés à ce paquet par un **test vitest** (ADM-58, PR admin #173, épinglé sur `v1.6.0`) :
  `@ktk/contracts` en `devDependency` épinglée sur le tag, importée par le seul fichier de test. Rien
  n'entre dans le bundle. Monter en `v1.7.0` fait échouer la garde tant que `KLASH_THEME` manque au
  miroir `shopApi.ts`, puis à `TYPE_LABELS` et `TYPE_COLORS` de `ShopAdminPage.tsx` (voir CHANGELOG).
- `ktkarena-mobile` : **ne l'importe pas en production**. Ses miroirs (une quarantaine de types) sont
  confrontés à ce contenu par sa garde `ds:enums`, que le mobile étend pendant le lancement (décision n° 2). ⚠️ **NE PAS utiliser `file:../`** — les builds EAS cloud n'uploadent que le repo, une dépendance vers un dossier frère casse le build (vérifié juin 2026, fix/wallet-types-pagination). Deux options : dépendance **git** (`github:jordanZeledev/ktkarena-contracts#vX.Y.Z`, fonctionne sur EAS car npm la résout à l'installation et le dépôt est public), ou conserver une copie vendorée locale synchronisée par script avec commentaire pointant vers la source de vérité (état actuel).
