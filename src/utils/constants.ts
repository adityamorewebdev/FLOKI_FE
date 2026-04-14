/**
 * Constants
 * Application-wide constants and configuration
 */

import { FirebaseErrorMap } from '../types/authTypes';

// ========================
// API Configuration
// ========================

/**
 * Backend API base URL
 * For Android emulator, use 10.0.2.2 (maps to host's localhost)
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
} as const;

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
  primary: '#6C63FF',
  primaryDark: '#5A52D5',
  primaryLight: '#8B85FF',

  // Background
  background: '#0F0F23',
  surface: '#1A1A2E',
  surfaceLight: '#25253D',
  surfaceElevated: '#2D2D4A',

  // Text
  textPrimary: '#E8E8F0',
  textSecondary: '#9090B0',
  textMuted: '#606080',
  textOnPrimary: '#FFFFFF',

  // Status
  error: '#FF6B6B',
  errorLight: '#FF8A8A',
  errorBackground: 'rgba(255, 107, 107, 0.1)',
  success: '#51CF66',
  successBackground: 'rgba(81, 207, 102, 0.1)',
  warning: '#FFD43B',

  // Borders
  border: '#2A2A45',
  borderFocused: '#6C63FF',
  borderError: '#FF6B6B',

  // Google
  googleRed: '#DB4437',
  googleRedDark: '#C23321',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.5)',
} as const;

export const FONTS = {
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 22,
    xxl: 28,
    xxxl: 34,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  xxxxl: 40,
} as const;

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 50,
} as const;
