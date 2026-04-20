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

// ========================
// API Configuration
// ========================

/**
 * Backend API base URL
 * For Android emulator, use 10.0.2.2 (maps to host's localhost)
 * For iOS simulator, use localhost
 * For physical device, use your machine's local IP address
 */
export const API_BASE_URL = 'http://10.0.2.2:3000';

/**
 * Google Sign-In Web Client ID
 * Get this from: Firebase Console → Authentication → Sign-in method → Google → Web SDK configuration → Web client ID
 * Replace the placeholder below with your actual Web Client ID.
 */
export const GOOGLE_WEB_CLIENT_ID =
  '987582090672-or898e4o7g0vb05fn8km7bc33306bgdf.apps.googleusercontent.com';

// Auth API endpoints
export const API_ENDPOINTS = {
  REGISTER: `${API_BASE_URL}/api/auth/register`,
  LOGIN: `${API_BASE_URL}/api/auth/login`,
  GOOGLE: `${API_BASE_URL}/api/auth/google`,
  MINING_STATUS: `${API_BASE_URL}/api/mining/status`,
  MINING_START: `${API_BASE_URL}/api/mining/start`,
  MINING_CLAIM: `${API_BASE_URL}/api/mining/claim`,
  MINING_WITHDRAW: `${API_BASE_URL}/api/mining/withdraw`,
  WALLET_BALANCE: `${API_BASE_URL}/api/mining/wallet`,
  WALLET_WITHDRAWALS_PENDING: `${API_BASE_URL}/api/mining/withdrawals/pending`,
  MINING_HISTORY: `${API_BASE_URL}/api/mining/history`,
  ACCOUNT_STATS: `${API_BASE_URL}/api/mining/account-stats`,
  DAILY_REWARDS_STATUS: `${API_BASE_URL}/api/daily-rewards/status`,
  DAILY_REWARDS_CLAIM: `${API_BASE_URL}/api/daily-rewards/claim`,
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
