/**
 * Constants
 * Application-wide constants and configuration.
 *
 * UI tokens (COLORS, FONTS, SPACING, BORDER_RADIUS) are thin views over
 * the global theme in src/theme. Change palette/typography/spacing in
 * src/theme/* and these exports update automatically.
 */

import { FirebaseErrorMap } from '../types/authTypes';
import { palette, fontSize, fontWeight, spacing, radii } from '../theme';

import { 
  API_BASE_URL as ENV_API_BASE_URL, 
  GOOGLE_WEB_CLIENT_ID as ENV_GOOGLE_WEB_CLIENT_ID,
  ADMOB_BANNER_ID as ENV_ADMOB_BANNER_ID,
  ADMOB_INTERSTITIAL_ID as ENV_ADMOB_INTERSTITIAL_ID,
  ADMOB_REWARDED_ID as ENV_ADMOB_REWARDED_ID
} from '@env';

// ========================
// Assets & URIs
// ========================

export const ASSET_URIS = {
  MENU_BACKGROUND: 'https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2Fafac4ae2-d83f-402f-a419-c61bd133def6?alt=media&token=b36ddb37-ea10-41a8-8d74-7cc85200258f',
  LEADERBOARD_DEFAULT_AVATAR: 'https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F6ca6c04b-5186-44b1-b149-96084d349959?alt=media&token=09df017e-c0c3-45d4-b28e-0ec4a31d61fc',
  DRAGON_HOARD_BANNER: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8f8jh3vech8aMLwoEy-Yn17fS2DizSK3iQrjLcMT-cwcVh0jSPu1_TSSHldxeNbJuj6lj4YaWXJftA1gEWlCe8Xam2kUQDyb5canvaBGA4ug_w4dL95D-6M_9x-Ad2M04iMaS2h_0qGxq659h3RJGwrQ8MiSwIMS_R9ybmV3Q469vOVQQYMNQdCRbc2OsmPxCizze434HrXhQGKMOTiV0gmYCQQFJ3UkcGRsbCDlx88m63XkxqpwB9WtCgUXC8DwC9ay-VguxPyU',
} as const;


// ========================
// API Configuration
// ========================

/**
 * Backend API base URL
 * For Android emulator, use 10.0.2.2 (maps to host's localhost)
 * For iOS simulator, use localhost
 * For physical device, use your machine's local IP address
 */
export const API_BASE_URL = ENV_API_BASE_URL || 'http://10.0.2.2:3000';

export const GOOGLE_WEB_CLIENT_ID = ENV_GOOGLE_WEB_CLIENT_ID || '';

// AdMob Configuration
export const ADMOB_BANNER_ID = ENV_ADMOB_BANNER_ID || 'ca-app-pub-5465130983588230/6124111754';
export const ADMOB_INTERSTITIAL_ID = ENV_ADMOB_INTERSTITIAL_ID || 'ca-app-pub-5465130983588230/9657222140';
export const ADMOB_REWARDED_ID = ENV_ADMOB_REWARDED_ID || ADMOB_INTERSTITIAL_ID;



// Auth API endpoints
export const API_ENDPOINTS = {
  REGISTER: `${API_BASE_URL}/api/auth/register`,
  LOGIN: `${API_BASE_URL}/api/auth/login`,
  GOOGLE: `${API_BASE_URL}/api/auth/google`,
  ME: `${API_BASE_URL}/api/auth/me`,
  APP_SETTINGS: `${API_BASE_URL}/api/auth/settings`,
  ACCEPT_TERMS: `${API_BASE_URL}/api/auth/terms/accept`,
  LOGOUT: `${API_BASE_URL}/api/auth/logout`,
  PUSH_TOKEN: `${API_BASE_URL}/api/auth/push-token`,
  MINING_STATUS: `${API_BASE_URL}/api/mining/status`,
  MINING_START: `${API_BASE_URL}/api/mining/start`,
  MINING_MULTIPLIER: `${API_BASE_URL}/api/mining/multiplier`,
  MINING_CLAIM: `${API_BASE_URL}/api/mining/claim`,
  MINING_WITHDRAW: `${API_BASE_URL}/api/mining/withdraw`,
  WALLET_BALANCE: `${API_BASE_URL}/api/mining/wallet`,
  WALLET_WITHDRAWALS_PENDING: `${API_BASE_URL}/api/mining/withdrawals/pending`,
  WALLET_WITHDRAWALS_PAID: `${API_BASE_URL}/api/mining/withdrawals/paid`,
  MINING_HISTORY: `${API_BASE_URL}/api/mining/history`,
  MINING_LEADERBOARD: `${API_BASE_URL}/api/mining/leaderboard`,
  ACCOUNT_STATS: `${API_BASE_URL}/api/mining/account-stats`,
  DAILY_REWARDS_STATUS: `${API_BASE_URL}/api/daily-rewards/status`,
  DAILY_REWARDS_CLAIM: `${API_BASE_URL}/api/daily-rewards/claim`,
  GIFT_CLAIM: `${API_BASE_URL}/api/gift/claim`,
  REPORTS: `${API_BASE_URL}/api/reports`,
  REFERRAL_SUMMARY: `${API_BASE_URL}/api/referrals/summary`,
  NOTIFICATIONS: `${API_BASE_URL}/api/notifications`,
  NOTIFICATIONS_READ_ALL: `${API_BASE_URL}/api/notifications/read-all`,
  DEACTIVATE: `${API_BASE_URL}/api/auth`,
} as const;

// Mining configuration (frontend mirror — must match backend)
export const MINING_DURATION_SECONDS = 60;

// ========================
// Firebase Error Messages
// ========================

/**
 * Maps Firebase error codes to user-friendly messages
 */
export const FIREBASE_ERRORS: FirebaseErrorMap = {
  'auth/email-already-in-use':
    'This email is already registered. Please log in instead.',
  'auth/invalid-email': 'The email address is not valid.',
  'auth/weak-password': 'Password is too weak. Please use a stronger password.',
  'auth/user-not-found':
    'No account found with this email. Please register first.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
  'auth/network-request-failed':
    'Network error. Please check your internet connection.',
  'auth/invalid-credential':
    'Invalid credentials. Please check your email and password.',
  'auth/user-disabled': 'This account has been disabled. Contact support.',
  'auth/operation-not-allowed':
    'This sign-in method is not enabled. Contact support.',
};

/**
 * Get user-friendly error message from Firebase error code
 */
export const getFirebaseErrorMessage = (errorCode: string): string => {
  return (
    FIREBASE_ERRORS[errorCode] ||
    'An unexpected error occurred. Please try again.'
  );
};

// ========================
// UI Constants
// ========================

export const COLORS = {
  // Primary palette
  primary: palette.indigo,
  primaryDark: palette.indigoDark,
  primaryLight: palette.indigoLight,

  // Background
  background: palette.indigoBg,
  surface: palette.indigoSurface,
  surfaceLight: palette.indigoSurfaceAlt,
  surfaceElevated: palette.indigoSurfaceHi,

  // Text
  textPrimary: palette.textInk,
  textSecondary: palette.textDim,
  textMuted: palette.textFaint,
  textOnPrimary: palette.white,

  // Status
  error: palette.errorRed,
  errorLight: palette.errorRedLight,
  errorBackground: 'rgba(255, 107, 107, 0.1)',
  success: palette.successGreen,
  successBackground: 'rgba(81, 207, 102, 0.1)',
  warning: palette.warningYellow,

  // Borders
  border: palette.indigoBorder,
  borderFocused: palette.indigo,
  borderError: palette.errorRed,

  // Google
  googleRed: palette.googleRed,
  googleRedDark: palette.googleRedDark,

  // Misc
  white: palette.white,
  black: palette.black,
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.5)',
} as const;

export const FONTS = {
  sizes: {
    xs: fontSize.sm,
    sm: fontSize.base,
    md: fontSize.xl,
    lg: fontSize.xl3,
    xl: fontSize.xl5,
    xxl: fontSize.xl7,
    xxxl: fontSize.xl9,
  },
  weights: {
    regular: fontWeight.regular,
    medium: fontWeight.medium,
    semibold: fontWeight.semibold,
    bold: fontWeight.bold,
    extrabold: fontWeight.extrabold,
  },
} as const;

export const SPACING = {
  xs: spacing.sm,
  sm: spacing.base,
  md: spacing.xl,
  lg: spacing.xl3,
  xl: spacing.xl5,
  xxl: spacing.xl6,
  xxxl: spacing.xl8,
  xxxxl: 40,
} as const;

export const BORDER_RADIUS = {
  sm: radii.md,
  md: radii.xl - 6,
  lg: radii.xl - 2,
  xl: radii.xl2 - 2,
  full: radii.xl4,
} as const;
