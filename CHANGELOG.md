# Changelog — `@ktk/contracts`

Toutes les versions sont des **ajouts** : aucune valeur d'enum n'a jamais été retirée ni renommée.
Seule exception de forme, en `v1.6.0` : `WALL_BET_RELEASED` change de sous-ensemble sémantique (voir
cette entrée).

> ⚠️ **Un ajout de valeur d'enum est silencieux chez un consommateur qui ne bumpe pas.** Ni erreur
> de compilation, ni avertissement : la nouvelle valeur n'est simplement pas là, et une comparaison
> contre une chaîne serveur inconnue tombe dans le repli. C'est pourquoi ce fichier existe.
>
> ✅ **Ce fichier voyage avec le paquet installé** (`files` contient `CHANGELOG.md` depuis `0c52c8f` ;
> mesuré le 2026-12-10 : `npm pack --dry-run` liste `CHANGELOG.md`). Un consommateur le lit dans
> `node_modules/@ktk/contracts/CHANGELOG.md`.

---

## v1.7.0 — 2026-12-11

**Une valeur : `ShopItemType.KLASH_THEME`**, le thème d'une carte de klash, quatrième emplacement
d'habillage après `KLASH_STICKER`, `KLASH_TEXTURE` et `KLASH_INK` (« thèmes de carte klash »,
phase 1 ; API #662). Rien n'est retiré ni renommé. Le corps de `src/index.ts` est identique à
`contracts.ts` de l'API `main` `396be08b` (empreinte `ea4453f2…`, vérifiée par `verify:receivable -- --ledger` contre le registre de l'API à `396be08b`).

> ⚠️ **Le web casse à la compilation en montant :** `ITEM_TYPE_CONFIG` (`src/types/shop.ts:121`) est un
> `Record<ShopItemType, …>` exhaustif ; il lui faut une entrée `KLASH_THEME`. Tant que le web reste sur
> `v1.6.0`, le repli `configDuType()` couvre la valeur à l'exécution, puisque l'API peut déjà la servir.
>
> ⚠️ **La console d'administration casse aussi en montant :** sa garde vitest ADM-58
> (`src/__tests__/contrats-miroirs.test.ts:149`) échoue tant que son miroir `src/services/shopApi.ts`
> n'a pas `KLASH_THEME` ; et dès qu'il l'a, `TYPE_LABELS` et `TYPE_COLORS` (`src/pages/ShopAdminPage.tsx:37`
> et `:47`, deux `Record<ShopItemType, …>` exhaustifs) cassent à leur tour. Les trois dans la même PR.
>
> Le mobile ne consomme pas le paquet ; sa garde `ds:enums` couvre ses miroirs.

Rappel F-14 : changer la ref `#v1.6.0` → `#v1.7.0` dans `package.json`, **puis** `npm update @ktk/contracts`.

---

## v1.6.0 — 2026-12-11

**Resynchronisation : 86 jours de dérive acquittée, jamais publiée.** Le contrat de l'API a dépassé
`v1.5.0` le 2026-09-16 (`bet:lot_formed`). Le registre `ktkarena-api/scripts/contracts-ledger.json` a
ensuite acquitté chaque élargissement (le dernier le 2026-12-11) sans qu'aucun tag ne les porte. Cette version rattrape tout :
**+20 symboles, +26 valeurs dans 9 symboles existants**, et un reclassement (`WALL_BET_RELEASED`, voir
plus bas). Aucune valeur d'enum n'est retirée ni renommée. Le corps de `src/index.ts` est identique à
`contracts.ts` de l'API `main` `76f0ac81` (empreinte `eb98c5f5…`, vérifiée par `verify:receivable`).

### Symboles neufs

| symbole | valeurs | d'où |
| --- | --- | --- |
| `MarketRegime` | `STANDARD` · `LIVE_POT` | pot commun vivant (drapeaux **fermés** au lancement) |
| `PoolPhaseTrigger` | `SCHEDULED_JOB` · `SAFETY_NET` · `ADMIN` · `RESULT_AUTOMATION` | pot commun vivant, servi à la console |
| `PaymentKind` | `PURCHASE` · `DEPOSIT` · `WITHDRAWAL` | socle de paiement (#550, **hors lancement**) |
| `PaymentStatus` | `PENDING` · `PROCESSING` · `SUCCEEDED` · `FAILED` · `EXPIRED` · `CANCELLED` | idem |
| `PaymentMethod` | `CARD` · `ORANGE_MONEY` · `MTN_MOMO` | idem |
| `KycStatus` | `NONE` · `PENDING` · `VERIFIED` · `REJECTED` | idem |
| `OnboardingStep` | `USERNAME` · `STARTING_BALANCE` · `FIRST_BET` · `NOTIFICATIONS` | B43 |
| `ContentReportTargetType` | `WALL_BET` · `DM_MESSAGE` · `GROUP_MESSAGE` · `EVENT_CHAT_MESSAGE` · `MATCH_CHAT_MESSAGE` · `FEED_COMMENT` · `WALL_COMMENT` · `FEED_POST` | `POST /reports` |
| `GroupInvitePolicy` | `OWNER` · `ADMINS` · `MEMBERS` | réglages de ligue (colonnes `String`, pas des enums Prisma) |
| `GroupLeaderboardVisibility` | `ALL` · `TOP_3` · `HIDDEN` | idem |
| `GroupEventCreationPolicy` | `OWNER` · `ADMINS` · `MEMBERS` | idem (gouverne les **défis** de groupe malgré son nom) |
| `NOTIFICATION_TYPES_NEVER_EMITTED` | 7 types déclarés sans aucun émetteur serveur | refonte P4 |
| `DisputeResolution` | `MAINTAINED` · `REVERSED` · `CANCELLED` | valeurs servies hors Prisma (API-704) |
| `BetQuoteKind` | `PROJECTED_EVEN_MONEY` · `LIVE_POT` · `UNAVAILABLE` | devis de pari (API-713) |
| `BetQuoteReason` | `MARKET_NOT_DETERMINABLE` · `EVENT_NOT_OPEN` · `AMOUNT_BELOW_TIER_MIN` · `LIVE_POT_CAPACITY_REACHED` · `LIVE_POT_BET_DISPLACES_BETS` | idem |
| `GroupBetVisibility` | `PUBLIC` · `AMOUNT_HIDDEN` · `ANONYMOUS` · `AFTER_CLOSE` | paris de ligue (API-713) |
| `BettingLockedReason` | `pool_phase_active` · `betting_closed` | code WebSocket (API-713) |
| `WalletReferenceType` | 20 valeurs, dont `'cascade-bet'` (clé citée) | `referenceType` des transactions (API-713) — liste **ouverte** : prévoir un repli |
| `PlayerRank` | `LEGENDARY` · `DIAMOND` · `PLATINUM` · `GOLD` · `SILVER` · `BRONZE` | rangs servis (API-724) — ni `NONE` ni `VIP` |
| `WS_EVENTS_NEVER_EMITTED` | `event:pool_phase_imminent` · `event:pool_phase_started` · `dm:message_deleted` | canaux déclarés sans émetteur (API-711, API-712) |

> ⚠️ **`NOTIFICATION_TYPES_NEVER_EMITTED` : ne pas router ces types, ne leur câbler ni écran ni icône.**
> Le serveur ne les enverra jamais. Il inclut le type mural de `WALL_NOTIFICATION_TYPES_DECLARED_ONLY`
> (`WALL_BET_COMPLETED`). Même règle pour `WS_EVENTS_NEVER_EMITTED` : ne pas écouter ces canaux ; un
> message privé supprimé arrive par `dm:message_updated`.

### Valeurs ajoutées à des symboles existants

- `TransactionType` — `KTK_PURCHASE`, `WITHDRAWAL_PENDING`, `WITHDRAWAL_FEE`, `WITHDRAWAL_REVERSED` (15 → 19).
  Le paiement est hors lancement : ces lignes ne s'écrivent pas encore en production. Elles sont toutes
  `movesWallet === true`.
- `NotificationType` — `WALL_BET_COMMENTED`, `DISPUTE_RESOLVED`, `PAYMENT_SUCCEEDED`, `PAYMENT_FAILED`,
  `REFERRAL_JOINED`, `REFERRAL_FIRST_WIN`, `SONIC_PACK_APPROVED`, `SONIC_PACK_REJECTED`,
  `SONIC_STICKER_SAVED`, `MENTIONED` (65 → 75).
- `WALL_NOTIFICATION_TYPES_EMITTED` — `WALL_BET_COMMENTED`, `WALL_BET_RELEASED` (4 → 6).
- `ShopItemType` — `KLASH_INK` (l'encre de la pique d'une carte de klash).
- `EmailVerificationPurpose` — `TWO_FACTOR`.
- `MissionType` — `SEASON`.
- `OAuthProvider` — `APPLE`.
- `WallBetProposalStatus` — `WITHDRAWN` (#554).
- `WsEvent` — `BET_LOT_FORMED` (`bet:lot_formed`), `CHAT_MESSAGE_DELETED`, `EVENT_CHAT_MESSAGE_DELETED`,
  `GROUP_EVENT_RESOLVED`, `GROUP_UPDATED` (78 → 83).

> 🔴 **Trois `Record` exhaustifs du web cassent à la compilation à la montée** — c'est voulu, c'est
> ce qui rend ces ajouts bruyants (mesuré contre `ktkarena-web` `origin/HEAD` le 2026-12-11) :
>
> - `ITEM_TYPE_CONFIG` (`src/types/shop.ts:121`, `Record<ShopItemType, …>`) : il manque `KLASH_INK`
>   (WEB-44) ;
> - `TX_ICONS` et `TX_APLAT` (`src/components/wallet/LedgerTable.tsx:43` et `:96`,
>   `Record<TransactionType, …>`) : il manque `KTK_PURCHASE`, `WITHDRAWAL_PENDING`, `WITHDRAWAL_FEE`,
>   `WITHDRAWAL_REVERSED`.
>
> Les trois entrées vont **dans la PR qui bumpe**, au plus tard. Le rendu de la boutique a déjà un
> repli (`configDuType()`, `shop.ts:156`) : le risque est la compilation, pas l'exécution.

### Reclassement : `WALL_BET_RELEASED` est désormais émis

`WALL_BET_RELEASED` **quitte** `WALL_NOTIFICATION_TYPES_DECLARED_ONLY` (2 → 1) et entre dans
`WALL_NOTIFICATION_TYPES_EMITTED` : depuis l'api #628, l'annulation d'un klash par l'administration
notifie son auteur. La valeur existe toujours dans `NotificationType` ; seule sa classe change. Un
consommateur qui réunit les deux listes (le web, `WALL_NOTIFICATION_TYPES` dans `src/types/wall.ts`)
voit son union passer de 6 à 7 valeurs, à cause de l'ajout de `WALL_BET_COMMENTED` et non du
reclassement ; les commentaires de `wall.ts` (« les six », « les quatre », « ces deux-là ») sont à
mettre à jour à la montée. Un consommateur qui testait `DECLARED_ONLY.includes(WALL_BET_RELEASED)` reçoit
une erreur de type, et c'est voulu.

### Consommateurs

- `ktkarena-web` — ref `#v1.5.0` → `#v1.6.0` dans `package.json`, **puis** `npm update @ktk/contracts`
  (`npm install` seul garde l'ancien SHA, voir README) ; WEB-44 et les deux `Record<TransactionType, …>` de `LedgerTable.tsx` au plus tard dans la même PR.
- `ktkarena-api` — repasser `scripts/contracts-ledger.json` à `published` / `latestKnownTag: "v1.6.0"`
  une fois le tag posé.
- `ktkarena-mobile`, `ktkarena-admin` — ne consomment pas le paquet en production (décision n° 2 du
  lancement) : leurs miroirs sont confrontés à ce contenu par leur garde (`ds:enums` étendue, test
  vitest) et par l'audit de dérive.

## v1.5.0 — 2026-09-12

Ajout de `WALLBET_SHARE` à trois enums — `StatusType`, `DirectMessageType`, `GroupMessageType` —
pour le partage d'une carte klash (api #472, en ligne). Drapeau serveur `wall_share` **fermé** : la
valeur est publiée ici mais rien ne l'émet encore en production. Rien n'est retiré ni renommé.

> ⚠️ **Silencieux chez un consommateur qui ne bumpe pas** — ni erreur ni avertissement à la
> compilation ou à l'exécution : `WALLBET_SHARE` est simplement absente, et une comparaison contre
> cette chaîne serveur tombe dans le repli (voir l'avertissement en tête de ce fichier).
>
> **Consommateurs à bumper :**
>
> - `ktkarena-web` — dépendance git réelle, épinglée sur `v1.4.0` (PR web #150) : bumper vers
>   `v1.5.0`.
> - `ktkarena-api` — repasser `scripts/contracts-ledger.json` de `unpublished` à `published` une
>   fois le tag `v1.5.0` posé sur ce dépôt.
> - `ktkarena-admin` — ne déclare pas le paquet, recopie ses enums à la main dans
>   `src/services/wallApi.ts` et `src/services/transactionsApi.ts` : mise à jour manuelle.

## v1.4.0 — 2026-08-31

**La plus grosse version depuis l'origine, et elle porte 57 jours de dette.** Le paquet était figé
au 2026-07-04 (`v1.3.0`) pendant que l'API livrait les sept phases du mur puis la couche sémantique.
**+17 symboles, +23 valeurs**, en trois lots distincts. Après cette version, la dérive est nulle :
74 symboles de part et d'autre.

### Lot 1 — Klash / The Wall

Deux enums neufs :

| symbole | valeurs |
| --- | --- |
| `WallBetStatus` | `OPEN` · `COMPLETED` · `CANCELLED` · `RELEASED` |
| `WallBetProposalStatus` | `PENDING` · `ACCEPTED` · `DECLINED` · `EXPIRED` |

> ⚠️ **`WallBetProposalStatus` a QUATRE états et aucun `WITHDRAWN`.** C'est une décision, pas un
> oubli : il n'y a pas de retrait de proposition en V1, précisément parce qu'ajouter une valeur
> d'enum PostgreSQL est irréversible (pas de `DROP VALUE`). Un client qui en déclare un cinquième
> ment.
>
> ⚠️ **`RELEASED` n'est pas `CANCELLED`.** `CANCELLED` = quelqu'un a cliqué. `RELEASED` = le système
> a libéré seul (reliquat sous le minimum, ou borne `closesAt` atteinte). Deux enquêtes
> différentes.

Valeurs ajoutées :

- `MatchSource` — `WALL` (4 → 5).
- `TransactionType` — `WALL_LOCKED`, `WALL_RELEASED`, `WALL_PROPOSAL_LOCKED`,
  `WALL_PROPOSAL_RELEASED`, `BET_CANCEL_PENALTY` (10 → 15).
- `NotificationType` — `WALL_BET_DORMANT`, `WALL_PROPOSAL_RECEIVED`, `WALL_PROPOSAL_DECLINED`,
  `WALL_BET_MATCHED`, `WALL_BET_COMPLETED`, `WALL_BET_RELEASED`.

### Lot 2 — la couche sémantique

**Ce que trois dépôts clients recopiaient chacun à la main.** Ce sont des propriétés du **code
serveur**, non dérivables du schéma : aucun client ne pouvait les déduire.

| symbole | contenu |
| --- | --- |
| `BetOrigin` | `COMMUNITY` · `GROUP` · `CHALLENGE` · `WALL` |
| `WALL_NOTIFICATION_TYPES_EMITTED` | les 4 réellement écrits par un chemin serveur |
| `WALL_NOTIFICATION_TYPES_DECLARED_ONLY` | `WALL_BET_COMPLETED`, `WALL_BET_RELEASED` |
| `INFORMATIVE_TRANSACTION_TYPES` | `COMMISSION`, `BET_CANCEL_PENALTY` |
| `movesWallet(type)` | `false` pour les types informatifs, `true` sinon |

> 🔴 **`WALL_BET_COMPLETED` et `WALL_BET_RELEASED` sont DÉCLARÉS SANS ÉMETTEUR.** Rien côté serveur
> ne les écrit. Un `case` pour l'un des deux est du code mort qui donne l'illusion d'une couverture,
> et aucun outil ne le signalera. C'est exactement ce que `WALL_NOTIFICATION_TYPES_DECLARED_ONLY`
> existe pour dire.
>
> 🔴 **`COMMISSION` et `BET_CANCEL_PENALTY` portent un montant réel mais ne déplacent AUCUN
> portefeuille.** Tout code qui somme des transactions pour dériver un solde doit les exclure —
> utiliser `movesWallet`. L'oubli d'exclure `COMMISSION` a produit 48 fausses alertes `fatal` sur 50
> en une journée (2026-06-27) côté backend.
>
> ⚠️ **`movesWallet` est la PREMIÈRE FONCTION que ce paquet exporte.** Il cesse d'être de la donnée
> purement effaçable et se met à porter du **comportement**. Conséquence à tenir : un comportement
> figé dans un tag peut diverger du serveur d'une manière qu'une constante ne peut pas — un type
> informatif ajouté côté serveur *après* le tag que vous épinglez sera compté comme déplaçant un
> solde. Propriété à surveiller, pas victoire acquise.

### Lot 3 — les 57 jours de dette

Sans rapport avec le Klash, mais publié dans le même tag parce que le paquet n'avait pas bougé.

- **Statuts (stories)** — `StatusType`, `StatusPrivacy`, `StatusLifecycle`, `StatusMuteMode` ;
  `NotificationType.STATUS_RESHARED`.
- **Sous-catégories** — `SUBCATEGORIES`, `SUBCATEGORY_SLUGS`, `SubcategoryEntry`.
- **Divers** — `ConversationFolder`, `EmailVerificationPurpose`, `PricingMode`.
- **`WsEvent` — 10 canaux** : `BET_PLACED`, `CHALLENGE_ACCEPTED`, `CHALLENGE_DECLINED`,
  `DM_REQUEST_COUNT`, `STATUS_NEW`, `STATUS_DELETED`, `STATUS_VIEWED`, `STATUS_REACTION`,
  `STATUS_POLL_VOTE`, `STATUS_REVEALED` (68 → 78).

> ⚠️ Ces 10 canaux manquaient alors que `src/index.ts` porte la règle « les clients DOIVENT
> référencer ces constantes — jamais de littéraux ». La règle était intenable pour eux ; elle
> redevient tenable.

### Chaîne de distribution

- `npm run verify:receivable` — garde de réception : compile le contrat entrant sous le `tsconfig`
  de ce dépôt **et** vérifie l'empreinte du corps contre celle acquittée par
  `ktkarena-api/scripts/contracts-ledger.json`.
- Côté API, deux gardes locales (`verify:contracts`, `verify:contracts-sync`) bloquent désormais un
  push qui laisserait le contrat dériver sans qu'un tag le publie.
- Ce dépôt est **public** — décision actée, voir `README.md`.

---

## v1.3.0 — 2026-07-04

Sync API main : `SonicStickerPackStatus` (4 états de packs), `OAuthProvider`, enums `Season`
(battle-pass), `CHALLENGE`.

## v1.2.0 — 2026-06-12

`WsClientEvent.ODDS_LOBBY_JOIN` / `ODDS_LOBBY_LEAVE` (room lobby des cotes).

## v1.1.0 — 2026-06-12

Section WebSocket (`WsEvent` / `WsClientEvent`) + alias déprécié `WS_LEGACY_ODDS_UPDATE`.

## v1.0.0 — 2026-06-09

Paquet initial — les enums Prisma partagés, extraits de `ktkarena-api/src/shared/contracts.ts`.
