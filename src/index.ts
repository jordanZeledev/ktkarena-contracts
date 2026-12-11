// AUTO-GENERATED FILE — DO NOT EDIT.
// Miroir de ktkarena-api/src/shared/contracts.ts (branche main).
//
// Sources amont : ktkarena-api/prisma/schema.prisma
//               + ktkarena-api/src/modules/websocket/websocket.types.ts
//               + ktkarena-api/src/shared/bet-origin.type.ts
//               + ktkarena-api/src/shared/group-settings.constants.ts
//               + ktkarena-api/src/shared/served-values.constants.ts
//
// Flux de mise à jour : dans ktkarena-api, `npm run generate:contracts`, puis
// synchroniser ici (voir README.md) et bumper la version de ce paquet.
//
// ⚠️ NE RIEN AJOUTER DE LOCAL SOUS CET EN-TÊTE. Le CORPS de ce fichier doit
// rester identique à celui de contracts.ts : `npm run verify:receivable`
// compare son empreinte à celle acquittée par
// ktkarena-api/scripts/contracts-ledger.json, et le moindre symbole ajouté ici
// la ferait diverger. Une constante propre au paquet va dans un autre fichier.
export const UserRole = {
  USER: 'USER',
  ADMIN: 'ADMIN',
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const EventThematic = {
  SPORT: 'SPORT',
  POLITICS: 'POLITICS',
  ENTERTAINMENT: 'ENTERTAINMENT',
  BUSINESS: 'BUSINESS',
  TECH: 'TECH',
  OTHER: 'OTHER',
  ESPORTS_GAMING: 'ESPORTS_GAMING',
  CRYPTO: 'CRYPTO',
  SCIENCE_SPACE: 'SCIENCE_SPACE',
  CULTURE_SOCIETY: 'CULTURE_SOCIETY',
  INSOLITE: 'INSOLITE',
} as const;
export type EventThematic = (typeof EventThematic)[keyof typeof EventThematic];

export const EventResolutionType = {
  AUTO: 'AUTO',
  SEMI_AUTO: 'SEMI_AUTO',
  MANUAL: 'MANUAL',
} as const;
export type EventResolutionType =
  (typeof EventResolutionType)[keyof typeof EventResolutionType];

export const EventResolutionStatus = {
  PENDING: 'PENDING',
  FETCHING: 'FETCHING',
  SUGGESTED: 'SUGGESTED',
  AUTO_RESOLVED: 'AUTO_RESOLVED',
  MANUALLY_RESOLVED: 'MANUALLY_RESOLVED',
  DISPUTED: 'DISPUTED',
  CANCELLED: 'CANCELLED',
} as const;
export type EventResolutionStatus =
  (typeof EventResolutionStatus)[keyof typeof EventResolutionStatus];

export const QuestionType = {
  WINNER: 'WINNER',
  YES_NO: 'YES_NO',
  OVER_UNDER: 'OVER_UNDER',
  FIRST_TO: 'FIRST_TO',
  QUALIFIED: 'QUALIFIED',
} as const;
export type QuestionType = (typeof QuestionType)[keyof typeof QuestionType];

export const PricingMode = {
  EVEN_MONEY: 'EVEN_MONEY',
  MARKET: 'MARKET',
} as const;
export type PricingMode = (typeof PricingMode)[keyof typeof PricingMode];

export const MarketRegime = {
  STANDARD: 'STANDARD',
  LIVE_POT: 'LIVE_POT',
} as const;
export type MarketRegime = (typeof MarketRegime)[keyof typeof MarketRegime];

export const PoolPhaseTrigger = {
  SCHEDULED_JOB: 'SCHEDULED_JOB',
  SAFETY_NET: 'SAFETY_NET',
  ADMIN: 'ADMIN',
  RESULT_AUTOMATION: 'RESULT_AUTOMATION',
} as const;
export type PoolPhaseTrigger =
  (typeof PoolPhaseTrigger)[keyof typeof PoolPhaseTrigger];

export const EventStatus = {
  DRAFT: 'DRAFT',
  OPEN: 'OPEN',
  POOL_PHASE: 'POOL_PHASE',
  CLOSED: 'CLOSED',
  RESOLVED: 'RESOLVED',
  CANCELLED: 'CANCELLED',
} as const;
export type EventStatus = (typeof EventStatus)[keyof typeof EventStatus];

export const BetStatus = {
  PENDING: 'PENDING',
  MATCHED: 'MATCHED',
  POOLED: 'POOLED',
  WON: 'WON',
  LOST: 'LOST',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED',
} as const;
export type BetStatus = (typeof BetStatus)[keyof typeof BetStatus];

export const MatchStatus = {
  ACTIVE: 'ACTIVE',
  RESOLVED: 'RESOLVED',
  CANCELLED: 'CANCELLED',
} as const;
export type MatchStatus = (typeof MatchStatus)[keyof typeof MatchStatus];

export const TransactionType = {
  DEPOSIT: 'DEPOSIT',
  WITHDRAWAL: 'WITHDRAWAL',
  BET_PLACED: 'BET_PLACED',
  BET_CANCELLED: 'BET_CANCELLED',
  BET_CANCEL_PENALTY: 'BET_CANCEL_PENALTY',
  BET_REFUNDED: 'BET_REFUNDED',
  WIN_PAYOUT: 'WIN_PAYOUT',
  COMMISSION: 'COMMISSION',
  REFERRAL_BONUS: 'REFERRAL_BONUS',
  BONUS: 'BONUS',
  SHOP_PURCHASE: 'SHOP_PURCHASE',
  WALL_LOCKED: 'WALL_LOCKED',
  WALL_RELEASED: 'WALL_RELEASED',
  WALL_PROPOSAL_LOCKED: 'WALL_PROPOSAL_LOCKED',
  WALL_PROPOSAL_RELEASED: 'WALL_PROPOSAL_RELEASED',
  KTK_PURCHASE: 'KTK_PURCHASE',
  WITHDRAWAL_PENDING: 'WITHDRAWAL_PENDING',
  WITHDRAWAL_FEE: 'WITHDRAWAL_FEE',
  WITHDRAWAL_REVERSED: 'WITHDRAWAL_REVERSED',
} as const;
export type TransactionType =
  (typeof TransactionType)[keyof typeof TransactionType];

export const PaymentKind = {
  PURCHASE: 'PURCHASE',
  DEPOSIT: 'DEPOSIT',
  WITHDRAWAL: 'WITHDRAWAL',
} as const;
export type PaymentKind = (typeof PaymentKind)[keyof typeof PaymentKind];

export const PaymentStatus = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  SUCCEEDED: 'SUCCEEDED',
  FAILED: 'FAILED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];

export const PaymentMethod = {
  CARD: 'CARD',
  ORANGE_MONEY: 'ORANGE_MONEY',
  MTN_MOMO: 'MTN_MOMO',
} as const;
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];

export const KycStatus = {
  NONE: 'NONE',
  PENDING: 'PENDING',
  VERIFIED: 'VERIFIED',
  REJECTED: 'REJECTED',
} as const;
export type KycStatus = (typeof KycStatus)[keyof typeof KycStatus];

export const ReferralStatus = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  EXPIRED: 'EXPIRED',
} as const;
export type ReferralStatus =
  (typeof ReferralStatus)[keyof typeof ReferralStatus];

export const ShopItemType = {
  GIF_PACK: 'GIF_PACK',
  BADGE: 'BADGE',
  AVATAR_FRAME: 'AVATAR_FRAME',
  EMOTE: 'EMOTE',
  KLASH_STICKER: 'KLASH_STICKER',
  KLASH_TEXTURE: 'KLASH_TEXTURE',
  KLASH_INK: 'KLASH_INK',
  KLASH_THEME: 'KLASH_THEME',
} as const;
export type ShopItemType = (typeof ShopItemType)[keyof typeof ShopItemType];

export const ShopItemRarity = {
  COMMON: 'COMMON',
  RARE: 'RARE',
  EPIC: 'EPIC',
  LEGENDARY: 'LEGENDARY',
} as const;
export type ShopItemRarity =
  (typeof ShopItemRarity)[keyof typeof ShopItemRarity];

export const ShopItemCurrency = {
  KTK: 'KTK',
  XP_UNLOCK: 'XP_UNLOCK',
  HYBRID: 'HYBRID',
} as const;
export type ShopItemCurrency =
  (typeof ShopItemCurrency)[keyof typeof ShopItemCurrency];

export const OnboardingStep = {
  USERNAME: 'USERNAME',
  STARTING_BALANCE: 'STARTING_BALANCE',
  FIRST_BET: 'FIRST_BET',
  NOTIFICATIONS: 'NOTIFICATIONS',
} as const;
export type OnboardingStep =
  (typeof OnboardingStep)[keyof typeof OnboardingStep];

export const EmailVerificationPurpose = {
  LOGIN: 'LOGIN',
  ACCOUNT_DELETION: 'ACCOUNT_DELETION',
  EMAIL_CHANGE: 'EMAIL_CHANGE',
  TWO_FACTOR: 'TWO_FACTOR',
} as const;
export type EmailVerificationPurpose =
  (typeof EmailVerificationPurpose)[keyof typeof EmailVerificationPurpose];

export const FriendshipStatus = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  DECLINED: 'DECLINED',
  BLOCKED: 'BLOCKED',
} as const;
export type FriendshipStatus =
  (typeof FriendshipStatus)[keyof typeof FriendshipStatus];

export const ChallengeStatus = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  DECLINED: 'DECLINED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;
export type ChallengeStatus =
  (typeof ChallengeStatus)[keyof typeof ChallengeStatus];

export const UserReportCategory = {
  SPAM: 'SPAM',
  HARASSMENT: 'HARASSMENT',
  OFFENSIVE: 'OFFENSIVE',
  IMPERSONATION: 'IMPERSONATION',
  SUSPICIOUS_ACTIVITY: 'SUSPICIOUS_ACTIVITY',
  MINOR_AT_RISK: 'MINOR_AT_RISK',
  OTHER: 'OTHER',
} as const;
export type UserReportCategory =
  (typeof UserReportCategory)[keyof typeof UserReportCategory];

export const UserReportStatus = {
  PENDING: 'PENDING',
  REVIEWING: 'REVIEWING',
  ACTIONED: 'ACTIONED',
  DISMISSED: 'DISMISSED',
} as const;
export type UserReportStatus =
  (typeof UserReportStatus)[keyof typeof UserReportStatus];

export const ContentReportTargetType = {
  WALL_BET: 'WALL_BET',
  DM_MESSAGE: 'DM_MESSAGE',
  GROUP_MESSAGE: 'GROUP_MESSAGE',
  EVENT_CHAT_MESSAGE: 'EVENT_CHAT_MESSAGE',
  MATCH_CHAT_MESSAGE: 'MATCH_CHAT_MESSAGE',
  FEED_COMMENT: 'FEED_COMMENT',
  WALL_COMMENT: 'WALL_COMMENT',
  FEED_POST: 'FEED_POST',
} as const;
export type ContentReportTargetType =
  (typeof ContentReportTargetType)[keyof typeof ContentReportTargetType];

export const NotificationType = {
  FRIEND_REQUEST: 'FRIEND_REQUEST',
  FRIEND_ACCEPTED: 'FRIEND_ACCEPTED',
  GROUP_INVITE: 'GROUP_INVITE',
  CHALLENGE_RECEIVED: 'CHALLENGE_RECEIVED',
  CHALLENGE_ACCEPTED: 'CHALLENGE_ACCEPTED',
  CHALLENGE_DECLINED: 'CHALLENGE_DECLINED',
  CHALLENGE_EXPIRED: 'CHALLENGE_EXPIRED',
  BET_MATCHED: 'BET_MATCHED',
  BET_WON: 'BET_WON',
  BET_LOST: 'BET_LOST',
  BET_REFUNDED: 'BET_REFUNDED',
  BET_MATCHED_P2P: 'BET_MATCHED_P2P',
  BET_MATCHED_AGGREGATED: 'BET_MATCHED_AGGREGATED',
  BET_MATCHED_CASCADE: 'BET_MATCHED_CASCADE',
  BET_PARTIALLY_MATCHED: 'BET_PARTIALLY_MATCHED',
  BET_POOLED: 'BET_POOLED',
  BET_QUEUED: 'BET_QUEUED',
  BET_CAPPED: 'BET_CAPPED',
  BET_REDIRECTED_POOL: 'BET_REDIRECTED_POOL',
  BET_QUEUE_MATCHED: 'BET_QUEUE_MATCHED',
  BET_WON_P2P: 'BET_WON_P2P',
  BET_WON_POOL: 'BET_WON_POOL',
  BET_POOL_REFUNDED: 'BET_POOL_REFUNDED',
  EVENT_STARTING_SOON: 'EVENT_STARTING_SOON',
  EVENT_RESOLVED: 'EVENT_RESOLVED',
  ACHIEVEMENT_UNLOCKED: 'ACHIEVEMENT_UNLOCKED',
  MISSION_COMPLETED: 'MISSION_COMPLETED',
  LEVEL_UP: 'LEVEL_UP',
  WELCOME: 'WELCOME',
  EVENT_NEW_FAVORITE: 'EVENT_NEW_FAVORITE',
  EVENT_POPULAR: 'EVENT_POPULAR',
  EVENT_CLOSING_SOON: 'EVENT_CLOSING_SOON',
  FRIEND_BET_PLACED: 'FRIEND_BET_PLACED',
  RANKING_OVERTAKEN: 'RANKING_OVERTAKEN',
  GROUP_MEMBER_WON: 'GROUP_MEMBER_WON',
  PREDICTION_CORRECT_NUDGE: 'PREDICTION_CORRECT_NUDGE',
  PREDICTION_STREAK_NUDGE: 'PREDICTION_STREAK_NUDGE',
  PREDICTION_WEEKLY_SUMMARY: 'PREDICTION_WEEKLY_SUMMARY',
  PREDICTION_BADGE_NUDGE: 'PREDICTION_BADGE_NUDGE',
  MISSION_DAILY_AVAILABLE: 'MISSION_DAILY_AVAILABLE',
  MISSION_ALMOST_DONE: 'MISSION_ALMOST_DONE',
  ACHIEVEMENT_NEAR: 'ACHIEVEMENT_NEAR',
  STREAK_DANGER: 'STREAK_DANGER',
  LEVEL_UP_NEAR: 'LEVEL_UP_NEAR',
  REENGAGEMENT_2D: 'REENGAGEMENT_2D',
  REENGAGEMENT_5D: 'REENGAGEMENT_5D',
  REENGAGEMENT_7D: 'REENGAGEMENT_7D',
  REENGAGEMENT_14D_BONUS: 'REENGAGEMENT_14D_BONUS',
  REENGAGEMENT_30D: 'REENGAGEMENT_30D',
  ADMIN_BROADCAST: 'ADMIN_BROADCAST',
  PREDICTION_TIER_PROMOTED: 'PREDICTION_TIER_PROMOTED',
  SHOP_ITEM_UNLOCKED: 'SHOP_ITEM_UNLOCKED',
  SHOP_NEW_ITEM: 'SHOP_NEW_ITEM',
  SHOP_LIMITED_ENDING: 'SHOP_LIMITED_ENDING',
  NEW_FOLLOWER: 'NEW_FOLLOWER',
  FEED_POST_LIKED: 'FEED_POST_LIKED',
  FEED_POST_COMMENTED: 'FEED_POST_COMMENTED',
  FEED_POST_REPOSTED: 'FEED_POST_REPOSTED',
  STATUS_RESHARED: 'STATUS_RESHARED',
  WALL_BET_DORMANT: 'WALL_BET_DORMANT',
  WALL_PROPOSAL_RECEIVED: 'WALL_PROPOSAL_RECEIVED',
  WALL_PROPOSAL_DECLINED: 'WALL_PROPOSAL_DECLINED',
  WALL_BET_MATCHED: 'WALL_BET_MATCHED',
  WALL_BET_COMPLETED: 'WALL_BET_COMPLETED',
  WALL_BET_RELEASED: 'WALL_BET_RELEASED',
  WALL_BET_COMMENTED: 'WALL_BET_COMMENTED',
  DISPUTE_RESOLVED: 'DISPUTE_RESOLVED',
  PAYMENT_SUCCEEDED: 'PAYMENT_SUCCEEDED',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  REFERRAL_JOINED: 'REFERRAL_JOINED',
  REFERRAL_FIRST_WIN: 'REFERRAL_FIRST_WIN',
  SONIC_PACK_APPROVED: 'SONIC_PACK_APPROVED',
  SONIC_PACK_REJECTED: 'SONIC_PACK_REJECTED',
  SONIC_STICKER_SAVED: 'SONIC_STICKER_SAVED',
  MENTIONED: 'MENTIONED',
} as const;
export type NotificationType =
  (typeof NotificationType)[keyof typeof NotificationType];

export const NotificationScheduleStatus = {
  PENDING: 'PENDING',
  SENT: 'SENT',
  READ: 'READ',
  SKIPPED: 'SKIPPED',
  FAILED: 'FAILED',
} as const;
export type NotificationScheduleStatus =
  (typeof NotificationScheduleStatus)[keyof typeof NotificationScheduleStatus];

export const MissionType = {
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  SEASON: 'SEASON',
} as const;
export type MissionType = (typeof MissionType)[keyof typeof MissionType];

export const MissionAction = {
  LOGIN: 'LOGIN',
  PLACE_BET: 'PLACE_BET',
  WIN_BET: 'WIN_BET',
  CLAIM_DAILY_REWARD: 'CLAIM_DAILY_REWARD',
  REFER_FRIEND: 'REFER_FRIEND',
} as const;
export type MissionAction = (typeof MissionAction)[keyof typeof MissionAction];

export const ReactionType = {
  EMOJI: 'EMOJI',
  GIF: 'GIF',
  SONIC_STICKER: 'SONIC_STICKER',
} as const;
export type ReactionType = (typeof ReactionType)[keyof typeof ReactionType];

export const LogSeverity = {
  INFO: 'INFO',
  WARNING: 'WARNING',
  CRITICAL: 'CRITICAL',
} as const;
export type LogSeverity = (typeof LogSeverity)[keyof typeof LogSeverity];

export const ReviewStatus = {
  PENDING: 'PENDING',
  DISMISSED: 'DISMISSED',
  ACTIONED: 'ACTIONED',
} as const;
export type ReviewStatus = (typeof ReviewStatus)[keyof typeof ReviewStatus];

export const TierLevel = {
  DISCOVERY: 'DISCOVERY',
  STANDARD: 'STANDARD',
  PREMIUM: 'PREMIUM',
  ELITE: 'ELITE',
  INSTITUTIONAL: 'INSTITUTIONAL',
} as const;
export type TierLevel = (typeof TierLevel)[keyof typeof TierLevel];

export const TierStatus = {
  GREEN: 'GREEN',
  YELLOW: 'YELLOW',
  ORANGE: 'ORANGE',
  RED: 'RED',
} as const;
export type TierStatus = (typeof TierStatus)[keyof typeof TierStatus];

export const MatchSource = {
  INTRA_TIER: 'INTRA_TIER',
  CASCADE_UP: 'CASCADE_UP',
  CASCADE_DOWN: 'CASCADE_DOWN',
  CHALLENGE: 'CHALLENGE',
  WALL: 'WALL',
} as const;
export type MatchSource = (typeof MatchSource)[keyof typeof MatchSource];

export const PoolParticipationStatus = {
  ACTIVE: 'ACTIVE',
  WON: 'WON',
  LOST: 'LOST',
  REFUNDED: 'REFUNDED',
} as const;
export type PoolParticipationStatus =
  (typeof PoolParticipationStatus)[keyof typeof PoolParticipationStatus];

export const QueueStatus = {
  WAITING: 'WAITING',
  PARTIALLY_MATCHED: 'PARTIALLY_MATCHED',
  FULLY_MATCHED: 'FULLY_MATCHED',
  POOLED: 'POOLED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;
export type QueueStatus = (typeof QueueStatus)[keyof typeof QueueStatus];

export const CascadeMode = {
  DISABLED: 'DISABLED',
  AUTO: 'AUTO',
  MANUAL: 'MANUAL',
} as const;
export type CascadeMode = (typeof CascadeMode)[keyof typeof CascadeMode];

export const PoolAcceptance = {
  NEVER: 'NEVER',
  IF_NEEDED: 'IF_NEEDED',
  ALWAYS: 'ALWAYS',
} as const;
export type PoolAcceptance =
  (typeof PoolAcceptance)[keyof typeof PoolAcceptance];

export const OAuthProvider = {
  GOOGLE: 'GOOGLE',
  APPLE: 'APPLE',
} as const;
export type OAuthProvider = (typeof OAuthProvider)[keyof typeof OAuthProvider];

export const XPReason = {
  BET_PLACED: 'BET_PLACED',
  BET_WON: 'BET_WON',
  BET_WON_HIGH_ODDS: 'BET_WON_HIGH_ODDS',
  DAILY_FIRST_BET: 'DAILY_FIRST_BET',
  MISSION_COMPLETED: 'MISSION_COMPLETED',
  REFERRAL_SIGNUP: 'REFERRAL_SIGNUP',
  REFERRAL_FIRST_BET: 'REFERRAL_FIRST_BET',
  WIN_STREAK_BONUS: 'WIN_STREAK_BONUS',
  EMAIL_VERIFIED: 'EMAIL_VERIFIED',
  TWO_FACTOR_ENABLED: 'TWO_FACTOR_ENABLED',
  PROFILE_COMPLETED: 'PROFILE_COMPLETED',
  LEVEL_UP_BONUS: 'LEVEL_UP_BONUS',
  ADMIN_GRANT: 'ADMIN_GRANT',
  ACHIEVEMENT_UNLOCKED: 'ACHIEVEMENT_UNLOCKED',
  GROUP_CREATED: 'GROUP_CREATED',
  GROUP_INVITE_ACCEPTED: 'GROUP_INVITE_ACCEPTED',
  DAILY_LOGIN: 'DAILY_LOGIN',
  PREDICTION_MADE: 'PREDICTION_MADE',
  PREDICTION_CORRECT: 'PREDICTION_CORRECT',
  SOCIAL_FRIEND_BET: 'SOCIAL_FRIEND_BET',
  GROUP_BET_WON: 'GROUP_BET_WON',
  WEEKLY_CHALLENGE: 'WEEKLY_CHALLENGE',
  FEED_PRONOSTIC: 'FEED_PRONOSTIC',
  FEED_SHARE_BET: 'FEED_SHARE_BET',
  FEED_COMMENT: 'FEED_COMMENT',
} as const;
export type XPReason = (typeof XPReason)[keyof typeof XPReason];

export const GroupVisibility = {
  PRIVATE: 'PRIVATE',
  SEMI_PRIVATE: 'SEMI_PRIVATE',
} as const;
export type GroupVisibility =
  (typeof GroupVisibility)[keyof typeof GroupVisibility];

export const GroupMemberRole = {
  OWNER: 'OWNER',
  ADMIN: 'ADMIN',
  MEMBER: 'MEMBER',
} as const;
export type GroupMemberRole =
  (typeof GroupMemberRole)[keyof typeof GroupMemberRole];

export const GroupInvitationStatus = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  DECLINED: 'DECLINED',
  EXPIRED: 'EXPIRED',
} as const;
export type GroupInvitationStatus =
  (typeof GroupInvitationStatus)[keyof typeof GroupInvitationStatus];

export const GroupActivityType = {
  MEMBER_JOINED: 'MEMBER_JOINED',
  MEMBER_LEFT: 'MEMBER_LEFT',
  MEMBER_BANNED: 'MEMBER_BANNED',
  BET_PLACED: 'BET_PLACED',
  BET_MATCHED: 'BET_MATCHED',
  BET_WON: 'BET_WON',
  BET_LOST: 'BET_LOST',
  RANKING_CHANGE: 'RANKING_CHANGE',
  GROUP_CREATED: 'GROUP_CREATED',
  GROUP_UPDATED: 'GROUP_UPDATED',
  SEASON_STARTED: 'SEASON_STARTED',
  SEASON_ENDED: 'SEASON_ENDED',
  CHALLENGE_SENT: 'CHALLENGE_SENT',
} as const;
export type GroupActivityType =
  (typeof GroupActivityType)[keyof typeof GroupActivityType];

export const ExperimentStatus = {
  DRAFT: 'DRAFT',
  RUNNING: 'RUNNING',
  PAUSED: 'PAUSED',
  CONCLUDED: 'CONCLUDED',
  CANCELLED: 'CANCELLED',
} as const;
export type ExperimentStatus =
  (typeof ExperimentStatus)[keyof typeof ExperimentStatus];

export const GroupMessageType = {
  TEXT: 'TEXT',
  IMAGE: 'IMAGE',
  SYSTEM: 'SYSTEM',
  VOICE_MESSAGE: 'VOICE_MESSAGE',
  EVENT_SHARE: 'EVENT_SHARE',
  SONIC_STICKER: 'SONIC_STICKER',
  CHALLENGE: 'CHALLENGE',
  WALLBET_SHARE: 'WALLBET_SHARE',
} as const;
export type GroupMessageType =
  (typeof GroupMessageType)[keyof typeof GroupMessageType];

export const PredictionResult = {
  PENDING: 'PENDING',
  CORRECT: 'CORRECT',
  INCORRECT: 'INCORRECT',
  CANCELLED: 'CANCELLED',
} as const;
export type PredictionResult =
  (typeof PredictionResult)[keyof typeof PredictionResult];

export const EventSuggestionStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  EXPIRED: 'EXPIRED',
  RESULT_READY: 'RESULT_READY',
  RESOLVED: 'RESOLVED',
} as const;
export type EventSuggestionStatus =
  (typeof EventSuggestionStatus)[keyof typeof EventSuggestionStatus];

export const EventChatMessageType = {
  TEXT: 'TEXT',
  STICKER: 'STICKER',
  SYSTEM: 'SYSTEM',
  SONIC_STICKER: 'SONIC_STICKER',
} as const;
export type EventChatMessageType =
  (typeof EventChatMessageType)[keyof typeof EventChatMessageType];

export const DirectMessageType = {
  TEXT: 'TEXT',
  STICKER: 'STICKER',
  SONIC_STICKER: 'SONIC_STICKER',
  EVENT_SHARE: 'EVENT_SHARE',
  CHALLENGE: 'CHALLENGE',
  VOICE_MESSAGE: 'VOICE_MESSAGE',
  IMAGE: 'IMAGE',
  SYSTEM: 'SYSTEM',
  STATUS_REPLY: 'STATUS_REPLY',
  WALLBET_SHARE: 'WALLBET_SHARE',
} as const;
export type DirectMessageType =
  (typeof DirectMessageType)[keyof typeof DirectMessageType];

export const SonicStickerReportStatus = {
  PENDING: 'PENDING',
  DISMISSED: 'DISMISSED',
  ACTIONED: 'ACTIONED',
} as const;
export type SonicStickerReportStatus =
  (typeof SonicStickerReportStatus)[keyof typeof SonicStickerReportStatus];

export const SonicStickerPackStatus = {
  DRAFT: 'DRAFT',
  PENDING_REVIEW: 'PENDING_REVIEW',
  PUBLISHED: 'PUBLISHED',
  REJECTED: 'REJECTED',
} as const;
export type SonicStickerPackStatus =
  (typeof SonicStickerPackStatus)[keyof typeof SonicStickerPackStatus];

export const FeedPostType = {
  PRONOSTIC: 'PRONOSTIC',
  BET_HIGHLIGHT: 'BET_HIGHLIGHT',
  HOT_EVENT: 'HOT_EVENT',
  REPOST: 'REPOST',
} as const;
export type FeedPostType = (typeof FeedPostType)[keyof typeof FeedPostType];

export const StatusType = {
  TEXT: 'TEXT',
  IMAGE: 'IMAGE',
  AUDIO: 'AUDIO',
  SONIC_STICKER: 'SONIC_STICKER',
  BET_SHARE: 'BET_SHARE',
  CHALLENGE_SHARE: 'CHALLENGE_SHARE',
  POST_SHARE: 'POST_SHARE',
  EVENT_SHARE: 'EVENT_SHARE',
  STATUS_RESHARE: 'STATUS_RESHARE',
  POLL: 'POLL',
  FLEX: 'FLEX',
  WALLBET_SHARE: 'WALLBET_SHARE',
} as const;
export type StatusType = (typeof StatusType)[keyof typeof StatusType];

export const StatusPrivacy = {
  FRIENDS: 'FRIENDS',
  FRIENDS_AND_FOLLOWERS: 'FRIENDS_AND_FOLLOWERS',
} as const;
export type StatusPrivacy = (typeof StatusPrivacy)[keyof typeof StatusPrivacy];

export const StatusLifecycle = {
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
  SCHEDULED: 'SCHEDULED',
} as const;
export type StatusLifecycle =
  (typeof StatusLifecycle)[keyof typeof StatusLifecycle];

export const StatusMuteMode = {
  MUTED: 'MUTED',
  HIDDEN: 'HIDDEN',
} as const;
export type StatusMuteMode =
  (typeof StatusMuteMode)[keyof typeof StatusMuteMode];

export const ConversationFolder = {
  PRIMARY: 'PRIMARY',
  REQUESTS: 'REQUESTS',
} as const;
export type ConversationFolder =
  (typeof ConversationFolder)[keyof typeof ConversationFolder];

export const AlertRuleType = {
  DAU_DROP: 'DAU_DROP',
  ERROR_RATE: 'ERROR_RATE',
  FRAUD_PENDING: 'FRAUD_PENDING',
  QUEUE_DEPTH: 'QUEUE_DEPTH',
  API_LATENCY_P95: 'API_LATENCY_P95',
} as const;
export type AlertRuleType = (typeof AlertRuleType)[keyof typeof AlertRuleType];

export const AlertSeverity = {
  INFO: 'INFO',
  WARNING: 'WARNING',
  CRITICAL: 'CRITICAL',
} as const;
export type AlertSeverity = (typeof AlertSeverity)[keyof typeof AlertSeverity];

export const AlertStatus = {
  UNREAD: 'UNREAD',
  ACKNOWLEDGED: 'ACKNOWLEDGED',
  RESOLVED: 'RESOLVED',
} as const;
export type AlertStatus = (typeof AlertStatus)[keyof typeof AlertStatus];

export const WebhookType = {
  SLACK: 'SLACK',
  DISCORD: 'DISCORD',
} as const;
export type WebhookType = (typeof WebhookType)[keyof typeof WebhookType];

export const WebhookSeverityThreshold = {
  CRITICAL: 'CRITICAL',
  WARNING: 'WARNING',
  INFO: 'INFO',
  OFF: 'OFF',
} as const;
export type WebhookSeverityThreshold =
  (typeof WebhookSeverityThreshold)[keyof typeof WebhookSeverityThreshold];

export const SeasonStatus = {
  UPCOMING: 'UPCOMING',
  ACTIVE: 'ACTIVE',
  CLOSED: 'CLOSED',
} as const;
export type SeasonStatus = (typeof SeasonStatus)[keyof typeof SeasonStatus];

export const SeasonRewardType = {
  BADGE: 'BADGE',
  FRAME: 'FRAME',
} as const;
export type SeasonRewardType =
  (typeof SeasonRewardType)[keyof typeof SeasonRewardType];

export const SeasonGrantVia = {
  CLAIM: 'CLAIM',
  AUTO: 'AUTO',
} as const;
export type SeasonGrantVia =
  (typeof SeasonGrantVia)[keyof typeof SeasonGrantVia];

export const WallBetStatus = {
  OPEN: 'OPEN',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  RELEASED: 'RELEASED',
} as const;
export type WallBetStatus = (typeof WallBetStatus)[keyof typeof WallBetStatus];

export const WallBetProposalStatus = {
  PENDING: 'PENDING',
  ACCEPTED: 'ACCEPTED',
  DECLINED: 'DECLINED',
  EXPIRED: 'EXPIRED',
  WITHDRAWN: 'WITHDRAWN',
} as const;
export type WallBetProposalStatus =
  (typeof WallBetProposalStatus)[keyof typeof WallBetProposalStatus];

// === WebSocket (Socket.IO) — noms d’événements ===
// Source: src/modules/websocket/websocket.types.ts.
// Les clients DOIVENT référencer ces constantes — jamais de littéraux.
// Canal de cotes live : le nom canonique est WsEvent.EVENT_ODDS_UPDATE
// ('event:odds_update').

export const WsEvent = {
  SESSION_REVOKED: 'session:revoked',
  NOTIFICATION_NEW: 'notification:new',
  NOTIFICATION_COUNT: 'notification:count',
  BET_PLACED: 'bet:placed',
  BET_MATCHED: 'bet:matched',
  BET_STATUS_CHANGED: 'bet:status_changed',
  BET_LOT_FORMED: 'bet:lot_formed',
  CHAT_MESSAGE: 'chat:message',
  CHAT_REACTION: 'chat:reaction',
  CHAT_MESSAGE_DELETED: 'chat:message_deleted',
  EVENT_ODDS_UPDATE: 'event:odds_update',
  EVENT_RESOLVED: 'event:resolved',
  EVENT_NEW: 'event:new',
  EVENT_STATUS_CHANGED: 'event:status_changed',
  EVENT_POOL_PHASE_IMMINENT: 'event:pool_phase_imminent',
  EVENT_POOL_PHASE_STARTED: 'event:pool_phase_started',
  EVENT_POOL_PHASE_COMPLETED: 'event:pool_phase_completed',
  EVENT_BETTING_LOCKED: 'event:betting_locked',
  BET_POOL_PHASE_ACCEPTED: 'bet:pool_phase_accepted',
  BET_POOL_PHASE_REFUNDED: 'bet:pool_phase_refunded',
  WALLET_BALANCE_UPDATE: 'wallet:balance_update',
  XP_GAINED: 'xp:gained',
  ACHIEVEMENT_UNLOCKED: 'achievement:unlocked',
  LEADERBOARD_UPDATE: 'leaderboard:update',
  EVENT_CHAT_MESSAGE: 'event_chat:message',
  EVENT_CHAT_REACTION: 'event_chat:reaction',
  EVENT_CHAT_ONLINE_COUNT: 'event_chat:online_count',
  EVENT_CHAT_TYPING: 'event_chat:typing',
  EVENT_CHAT_HISTORY: 'event_chat:history',
  EVENT_CHAT_ERROR: 'event_chat:error',
  EVENT_CHAT_RESOLVED: 'event_chat:resolved',
  EVENT_CHAT_MESSAGE_DELETED: 'event_chat:message_deleted',
  EVENT_CHAT_MOMENTUM: 'event_chat:momentum',
  EVENT_CHAT_BET_TICKER: 'event_chat:bet_ticker',
  EVENT_CHAT_MILESTONE: 'event_chat:milestone',
  DM_MESSAGE: 'dm:message',
  DM_MESSAGE_DELETED: 'dm:message_deleted',
  DM_MESSAGE_UPDATED: 'dm:message_updated',
  DM_READ: 'dm:read',
  DM_TYPING: 'dm:typing',
  DM_DELIVERED: 'dm:delivered',
  DM_MESSAGE_REACTION: 'dm:message_reaction',
  DM_MESSAGE_TRANSCRIBED: 'dm:message_transcribed',
  DM_CONVERSATION_UPDATED: 'dm:conversation_updated',
  DM_UNREAD_COUNT: 'dm:unread_count',
  DM_REQUEST_COUNT: 'dm:request_count',
  CHALLENGE_ACCEPTED: 'challenge:accepted',
  CHALLENGE_DECLINED: 'challenge:declined',
  PRESENCE_UPDATE: 'presence:update',
  PRESENCE_SNAPSHOT: 'presence:snapshot',
  SSTK_CONVERSION_COMPLETE: 'sstk:conversion_complete',
  SSTK_CONVERSION_FAILED: 'sstk:conversion_failed',
  FEED_NEW_POST: 'feed:new_post',
  FEED_REACTION: 'feed:reaction',
  FEED_COMMENT: 'feed:comment',
  STATUS_NEW: 'status:new',
  STATUS_VIEWED: 'status:viewed',
  STATUS_REACTION: 'status:reaction',
  STATUS_POLL_VOTE: 'status:poll_vote',
  STATUS_DELETED: 'status:deleted',
  STATUS_REVEALED: 'status:revealed',
  GROUP_MESSAGE: 'group:message',
  GROUP_MESSAGE_DELETED: 'group:message_deleted',
  GROUP_MESSAGE_PINNED: 'group:message_pinned',
  GROUP_MESSAGE_UNPINNED: 'group:message_unpinned',
  GROUP_MESSAGE_REACTION: 'group:message_reaction',
  GROUP_MESSAGE_TRANSCRIBED: 'group:message_transcribed',
  GROUP_BET_PLACED: 'group:bet_placed',
  GROUP_BET_RESOLVED: 'group:bet_resolved',
  GROUP_EVENT_RESOLVED: 'group:event_resolved',
  GROUP_MEMBER_JOINED: 'group:member_joined',
  GROUP_MEMBER_LEFT: 'group:member_left',
  GROUP_READ: 'group:read',
  GROUP_UPDATED: 'group:updated',
  CALL_INCOMING: 'call:incoming',
  CALL_RINGING: 'call:ringing',
  CALL_ACCEPTED: 'call:accepted',
  CALL_REJECTED: 'call:rejected',
  CALL_ENDED: 'call:ended',
  CALL_ERROR: 'call:error',
  CALL_OFFER: 'call:offer',
  CALL_ANSWER: 'call:answer',
  CALL_ICE_CANDIDATE: 'call:ice-candidate',
} as const;
export type WsEvent = (typeof WsEvent)[keyof typeof WsEvent];

export const WsClientEvent = {
  JOIN_EVENT: 'join:event',
  LEAVE_EVENT: 'leave:event',
  JOIN_MATCH: 'join:match',
  LEAVE_MATCH: 'leave:match',
  PING: 'ping',
  ODDS_LOBBY_JOIN: 'odds_lobby:join',
  ODDS_LOBBY_LEAVE: 'odds_lobby:leave',
  SEND_CHAT_MESSAGE: 'event_chat:send',
  TOGGLE_CHAT_REACTION: 'event_chat:toggle_reaction',
  CHAT_TYPING: 'event_chat:typing',
  DM_SEND: 'dm:send',
  DM_READ: 'dm:read',
  DM_TYPING: 'dm:typing',
  DM_DELIVERED: 'dm:delivered',
  CALL_INITIATE: 'call:initiate',
  CALL_ACCEPT: 'call:accept',
  CALL_REJECT: 'call:reject',
  CALL_HANGUP: 'call:hangup',
  CALL_OFFER: 'call:offer',
  CALL_ANSWER: 'call:answer',
  CALL_ICE_CANDIDATE: 'call:ice-candidate',
} as const;
export type WsClientEvent = (typeof WsClientEvent)[keyof typeof WsClientEvent];

/** @deprecated Alias de compat émis en doublon du nom canonique —
 * ne pas utiliser pour du neuf. Retrait suivi dans ktkarena-api/DEPRECATION.md. */
export const WS_LEGACY_ODDS_UPDATE = 'odds:update';

// === Sous-catégories par thématique (event sourcing/oracles) ===
// Source de vérité unique — le champ `subcategory` doit être un slug listé ici.
export const SUBCATEGORIES = {
  SPORT: [
    { slug: 'football', labelFr: 'Football', labelEn: 'Football' },
    {
      slug: 'football-afrique',
      labelFr: 'Football Afrique',
      labelEn: 'African Football',
    },
    { slug: 'basketball', labelFr: 'Basketball', labelEn: 'Basketball' },
    { slug: 'nba', labelFr: 'NBA', labelEn: 'NBA' },
    { slug: 'tennis', labelFr: 'Tennis', labelEn: 'Tennis' },
    { slug: 'mma-boxe', labelFr: 'MMA & Boxe', labelEn: 'MMA & Boxing' },
    { slug: 'f1', labelFr: 'Formule 1', labelEn: 'Formula 1' },
    { slug: 'nfl', labelFr: 'NFL', labelEn: 'NFL' },
  ],
  ESPORTS_GAMING: [
    { slug: 'lol', labelFr: 'League of Legends', labelEn: 'League of Legends' },
    { slug: 'cs2', labelFr: 'Counter-Strike 2', labelEn: 'Counter-Strike 2' },
    { slug: 'dota2', labelFr: 'Dota 2', labelEn: 'Dota 2' },
    {
      slug: 'fifa-efootball',
      labelFr: 'FIFA / eFootball',
      labelEn: 'FIFA / eFootball',
    },
    { slug: 'valorant', labelFr: 'Valorant', labelEn: 'Valorant' },
  ],
  CRYPTO: [
    { slug: 'bitcoin', labelFr: 'Bitcoin', labelEn: 'Bitcoin' },
    { slug: 'ethereum', labelFr: 'Ethereum', labelEn: 'Ethereum' },
    { slug: 'altcoins', labelFr: 'Altcoins', labelEn: 'Altcoins' },
    { slug: 'memecoins', labelFr: 'Memecoins', labelEn: 'Memecoins' },
  ],
  BUSINESS: [
    { slug: 'entreprises', labelFr: 'Entreprises', labelEn: 'Companies' },
    {
      slug: 'startups-tech',
      labelFr: 'Startups & Tech',
      labelEn: 'Startups & Tech',
    },
    {
      slug: 'economie-afrique',
      labelFr: 'Économie Afrique',
      labelEn: 'African Economy',
    },
    {
      slug: 'matieres-premieres',
      labelFr: 'Matières premières',
      labelEn: 'Commodities',
    },
  ],
  POLITICS: [
    { slug: 'elections', labelFr: 'Élections', labelEn: 'Elections' },
    {
      slug: 'politique-afrique',
      labelFr: 'Politique Afrique',
      labelEn: 'African Politics',
    },
    { slug: 'geopolitique', labelFr: 'Géopolitique', labelEn: 'Geopolitics' },
  ],
  ENTERTAINMENT: [
    { slug: 'cinema', labelFr: 'Cinéma', labelEn: 'Cinema' },
    { slug: 'musique', labelFr: 'Musique', labelEn: 'Music' },
    { slug: 'awards', labelFr: 'Awards', labelEn: 'Awards' },
    { slug: 'celebrites', labelFr: 'Célébrités', labelEn: 'Celebrities' },
    {
      slug: 'tv-streaming',
      labelFr: 'TV & Streaming',
      labelEn: 'TV & Streaming',
    },
  ],
  TECH: [
    {
      slug: 'produits-tech',
      labelFr: 'Produits Tech',
      labelEn: 'Tech Products',
    },
    {
      slug: 'ia',
      labelFr: 'Intelligence artificielle',
      labelEn: 'Artificial Intelligence',
    },
    {
      slug: 'reseaux-sociaux',
      labelFr: 'Réseaux sociaux',
      labelEn: 'Social Media',
    },
  ],
  SCIENCE_SPACE: [
    { slug: 'espace', labelFr: 'Espace', labelEn: 'Space' },
    {
      slug: 'ia',
      labelFr: 'Intelligence artificielle',
      labelEn: 'Artificial Intelligence',
    },
    {
      slug: 'climat-meteo',
      labelFr: 'Climat & Météo',
      labelEn: 'Climate & Weather',
    },
  ],
  CULTURE_SOCIETY: [
    { slug: 'societe', labelFr: 'Société', labelEn: 'Society' },
    { slug: 'religion', labelFr: 'Religion', labelEn: 'Religion' },
    { slug: 'education', labelFr: 'Éducation', labelEn: 'Education' },
  ],
  INSOLITE: [
    { slug: 'records', labelFr: 'Records', labelEn: 'Records' },
    { slug: 'viral', labelFr: 'Viral', labelEn: 'Viral' },
    { slug: 'paris-fous', labelFr: 'Paris fous', labelEn: 'Crazy bets' },
    { slug: 'people', labelFr: 'People', labelEn: 'Celebrities buzz' },
  ],
  OTHER: [],
} as const;
export type SubcategoryEntry = {
  slug: string;
  labelFr: string;
  labelEn: string;
};
/** Tous les slugs de sous-catégories valides, aplatis (validation). */
export const SUBCATEGORY_SLUGS: readonly string[] = Object.values(SUBCATEGORIES)
  .flat()
  .map((s) => s.slug);

// === Origine d'un pari (monde de provenance) ===
// Source: src/shared/bet-origin.type.ts (union manuscrite, PAS un enum Prisma).
// Valeur DÉRIVÉE à la lecture par resolveBetOrigin() — aucune colonne ne la stocke.
export const BetOrigin = {
  COMMUNITY: 'COMMUNITY',
  GROUP: 'GROUP',
  CHALLENGE: 'CHALLENGE',
  WALL: 'WALL',
} as const;
export type BetOrigin = (typeof BetOrigin)[keyof typeof BetOrigin];

// === Réglages de ligue (colonnes String de Group, PAS des enums Prisma) ===
// Source: src/shared/group-settings.constants.ts — mêmes valeurs que la
// validation de PATCH /groups/:id (UpdateGroupDto, @IsIn).
export const GroupInvitePolicy = {
  OWNER: 'OWNER',
  ADMINS: 'ADMINS',
  MEMBERS: 'MEMBERS',
} as const;
export type GroupInvitePolicy =
  (typeof GroupInvitePolicy)[keyof typeof GroupInvitePolicy];
export const GroupLeaderboardVisibility = {
  ALL: 'ALL',
  TOP_3: 'TOP_3',
  HIDDEN: 'HIDDEN',
} as const;
export type GroupLeaderboardVisibility =
  (typeof GroupLeaderboardVisibility)[keyof typeof GroupLeaderboardVisibility];
export const GroupEventCreationPolicy = {
  OWNER: 'OWNER',
  ADMINS: 'ADMINS',
  MEMBERS: 'MEMBERS',
} as const;
export type GroupEventCreationPolicy =
  (typeof GroupEventCreationPolicy)[keyof typeof GroupEventCreationPolicy];

// === Valeurs servies hors enum Prisma (colonnes String, unions, codes WS) ===
// Source: src/shared/served-values.constants.ts — la même liste valide les
// DTO et type le code serveur.
export const DisputeResolution = {
  MAINTAINED: 'MAINTAINED',
  REVERSED: 'REVERSED',
  CANCELLED: 'CANCELLED',
} as const;
export type DisputeResolution =
  (typeof DisputeResolution)[keyof typeof DisputeResolution];
export const BetQuoteKind = {
  PROJECTED_EVEN_MONEY: 'PROJECTED_EVEN_MONEY',
  LIVE_POT: 'LIVE_POT',
  UNAVAILABLE: 'UNAVAILABLE',
} as const;
export type BetQuoteKind = (typeof BetQuoteKind)[keyof typeof BetQuoteKind];
export const BetQuoteReason = {
  MARKET_NOT_DETERMINABLE: 'MARKET_NOT_DETERMINABLE',
  EVENT_NOT_OPEN: 'EVENT_NOT_OPEN',
  AMOUNT_BELOW_TIER_MIN: 'AMOUNT_BELOW_TIER_MIN',
  LIVE_POT_CAPACITY_REACHED: 'LIVE_POT_CAPACITY_REACHED',
  LIVE_POT_BET_DISPLACES_BETS: 'LIVE_POT_BET_DISPLACES_BETS',
} as const;
export type BetQuoteReason =
  (typeof BetQuoteReason)[keyof typeof BetQuoteReason];
export const GroupBetVisibility = {
  PUBLIC: 'PUBLIC',
  AMOUNT_HIDDEN: 'AMOUNT_HIDDEN',
  ANONYMOUS: 'ANONYMOUS',
  AFTER_CLOSE: 'AFTER_CLOSE',
} as const;
export type GroupBetVisibility =
  (typeof GroupBetVisibility)[keyof typeof GroupBetVisibility];
export const BettingLockedReason = {
  pool_phase_active: 'pool_phase_active',
  betting_closed: 'betting_closed',
} as const;
export type BettingLockedReason =
  (typeof BettingLockedReason)[keyof typeof BettingLockedReason];
export const WalletReferenceType = {
  bet: 'bet',
  'cascade-bet': 'cascade-bet',
  counterparty_cancel_release: 'counterparty_cancel_release',
  unmatched_cancel: 'unmatched_cancel',
  matching_residual_refund: 'matching_residual_refund',
  match: 'match',
  pool: 'pool',
  pool_phase: 'pool_phase',
  bet_queue: 'bet_queue',
  queue: 'queue',
  resolution_residual: 'resolution_residual',
  forced_close_residual: 'forced_close_residual',
  late_placement: 'late_placement',
  wall_bet: 'wall_bet',
  wall_bet_proposal: 'wall_bet_proposal',
  payment: 'payment',
  shop_pack: 'shop_pack',
  signup_bonus: 'signup_bonus',
  admin_adjustment: 'admin_adjustment',
  account_deletion_forfeit: 'account_deletion_forfeit',
} as const;
export type WalletReferenceType =
  (typeof WalletReferenceType)[keyof typeof WalletReferenceType];
export const PlayerRank = {
  LEGENDARY: 'LEGENDARY',
  DIAMOND: 'DIAMOND',
  PLATINUM: 'PLATINUM',
  GOLD: 'GOLD',
  SILVER: 'SILVER',
  BRONZE: 'BRONZE',
} as const;
export type PlayerRank = (typeof PlayerRank)[keyof typeof PlayerRank];
/**
 * Canaux WebSocket DÉCLARÉS mais JAMAIS émis (émetteurs sans appelant) : ne
 * pas les écouter. Un message privé supprimé arrive par `dm:message_updated`.
 */
export const WS_EVENTS_NEVER_EMITTED = [
  'event:pool_phase_imminent',
  'event:pool_phase_started',
  'dm:message_deleted',
] as const;

// === Sous-ensembles sémantiques (émis / informatifs) ===
// Propriétés du CODE serveur, non dérivables du schéma. Gardées par
// src/shared/contracts/contracts-semantics.guard.spec.ts.
/** Types de notification murale réellement ÉMIS par un chemin serveur. */
export const WALL_NOTIFICATION_TYPES_EMITTED = [
  NotificationType.WALL_BET_DORMANT,
  NotificationType.WALL_PROPOSAL_RECEIVED,
  NotificationType.WALL_PROPOSAL_DECLINED,
  NotificationType.WALL_BET_MATCHED,
  NotificationType.WALL_BET_COMMENTED,
  NotificationType.WALL_BET_RELEASED,
] as const;
/**
 * Déclarés en base, AUCUN émetteur serveur — NE PAS router, NE PAS câbler
 * d'écran : rien ne les écrira. Câbler une icône ou une navigation pour
 * ces valeurs, c'est du code mort qu'aucun outil ne signale.
 */
export const WALL_NOTIFICATION_TYPES_DECLARED_ONLY = [
  NotificationType.WALL_BET_COMPLETED,
] as const;
/**
 * Refonte P4 — TOUS les types déclarés en base sans AUCUN émetteur serveur
 * (les deux muraux compris). Le serveur ne les enverra jamais : ne pas les
 * router, ne pas leur câbler d'écran ni d'icône.
 */
export const NOTIFICATION_TYPES_NEVER_EMITTED = [
  NotificationType.EVENT_STARTING_SOON,
  NotificationType.PREDICTION_BADGE_NUDGE,
  NotificationType.MISSION_ALMOST_DONE,
  NotificationType.LEVEL_UP_NEAR,
  NotificationType.SHOP_NEW_ITEM,
  NotificationType.RANKING_OVERTAKEN,
  NotificationType.WALL_BET_COMPLETED,
] as const;
/**
 * INFORMATIF : montant réel, AUCUN mouvement de portefeuille. À EXCLURE de
 * toute somme de transactions dérivant un solde. Oublier `COMMISSION` a
 * coûté 48 fausses alertes `fatal` en une journée (2026-06-27).
 */
export const INFORMATIVE_TRANSACTION_TYPES = [
  TransactionType.COMMISSION,
  TransactionType.BET_CANCEL_PENALTY,
] as const;
/**
 * `true` si la ligne déplace réellement un solde.
 * ⚠️ Type INCONNU ⇒ `true` (prudent) : un client épinglé sur un tag ancien
 * comptera comme « déplace un solde » un type informatif ajouté APRÈS son
 * tag. Le retard de version est déplacé, pas supprimé — cette fonction
 * CONCENTRE le risque en un point, elle ne le referme pas.
 */
export const movesWallet = (type: string): boolean =>
  !(INFORMATIVE_TRANSACTION_TYPES as readonly string[]).includes(type);
