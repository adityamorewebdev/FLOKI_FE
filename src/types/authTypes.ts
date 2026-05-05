/**
 * Auth Types
 * Type definitions for authentication flow
 */

export interface AppSettingFaqItem {
  icon?: string;
  question: string;
  answer: string;
}

export interface AppSettingTermsItem {
  icon?: string;
  title: string;
  body: string;
}

export interface AppSettingAboutItem {
  icon?: string;
  title: string;
  body: string;
}

export interface AppSettingOtherApp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  link: string;
  icon: string;
  gradient: string[];
  accentColor: string;
  badge: string;
  comingSoon: boolean;
  isActive: boolean;
}

export interface AppSettings {
  faqItems: AppSettingFaqItem[];
  terms: {
    title: string;
    subtitle: string;
    items: AppSettingTermsItem[];
  };
  about: {
    title: string;
    subtitle: string;
    items: AppSettingAboutItem[];
  };
  dailyRewards?: number[];
  coinPrice?: number;
  referralRewardPercent?: number;
  admobSettings?: {
    bannerId: string;
    interstitialId: string;
    rewardedId: string;
  };
  otherApps?: AppSettingOtherApp[];
}

// Form state for registration
export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// Form state for login
export interface LoginFormData {
  email: string;
  password: string;
}

// Validation error state
export interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

// User data received from backend
export interface UserData {
  _id: string;
  name: string;
  email: string;
  firebaseUID: string;
  uid?: string;
  accountType?: 'email' | 'google';
  provider?: 'email' | 'google';
  status?: 'active' | 'deactivated' | 'banned';
  isBanned: boolean;
  bannedReason: string;
  termsConfirmationRequired?: boolean;
  acceptedTermsVersion?: string;
  termsAcceptedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  createdDate?: string;
  lastUpdated?: string;
}

// Backend API response
export interface AuthResponse {
  success: boolean;
  errorCode?: string;
  message: string;
  user?: UserData;
  appSettings?: AppSettings;
  errors?: string[];
}

export interface NotificationItem {
  notificationId: string;
  type: 'mining_started' | 'mining_claimed' | 'withdrawal_pending' | 'daily_reward' | 'mining_completed';
  title: string;
  body: string;
  isRead: boolean;
  sentAt?: string | null;
  createdAt?: string | null;
  meta?: Record<string, string>;
}

// Firebase error mapping
export interface FirebaseErrorMap {
  [key: string]: string;
}

// Navigation param list
export type AuthStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Wallet: undefined;
  Rewards: undefined;
  Account: undefined;
  Banned: undefined;
  Menu: {
    section: string;
  };
};
