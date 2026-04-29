/**
 * Auth Service
 * Handles communication with the backend API
 * Syncs Firebase-authenticated users with MongoDB
 */

import auth from '@react-native-firebase/auth';
import { API_ENDPOINTS } from '../utils/constants';
import { AuthResponse, UserData } from '../types/authTypes';
import { firebaseSignOut } from './firebase';
import {
  clearAppSettingsCache,
  primeAppSettingsCache,
} from './appSettingsService';

type SessionUserListener = (user: UserData | null) => void;
type AuthTransitionListener = (pending: boolean) => void;

let currentSessionUser: UserData | null = null;
const sessionUserListeners = new Set<SessionUserListener>();
let authTransitionPending = false;
const authTransitionListeners = new Set<AuthTransitionListener>();

const normalizeSessionUser = (user?: UserData | null): UserData | null => {
  if (!user) return null;

  return {
    ...user,
    isBanned: Boolean(user.isBanned),
    bannedReason: user.bannedReason || '',
    termsConfirmationRequired: Boolean(user.termsConfirmationRequired),
    acceptedTermsVersion: user.acceptedTermsVersion || '',
    termsAcceptedAt: user.termsAcceptedAt || null,
  };
};

const publishSessionUser = (user?: UserData | null) => {
  currentSessionUser = normalizeSessionUser(user);
  sessionUserListeners.forEach(listener => listener(currentSessionUser));
};

export const getCurrentSessionUser = (): UserData | null => currentSessionUser;

export const subscribeToSessionUser = (
  listener: SessionUserListener,
): (() => void) => {
  sessionUserListeners.add(listener);
  listener(currentSessionUser);

  return () => {
    sessionUserListeners.delete(listener);
  };
};

export const clearSessionUser = () => {
  publishSessionUser(null);
  clearAppSettingsCache();
};

const publishAuthTransition = (pending: boolean) => {
  authTransitionPending = pending;
  authTransitionListeners.forEach(listener => listener(authTransitionPending));
};

export const getAuthTransitionPending = (): boolean => authTransitionPending;

export const subscribeToAuthTransition = (
  listener: AuthTransitionListener,
): (() => void) => {
  authTransitionListeners.add(listener);
  listener(authTransitionPending);

  return () => {
    authTransitionListeners.delete(listener);
  };
};

export const setAuthTransitionPending = (pending: boolean) => {
  publishAuthTransition(pending);
};

export const rollbackFirebaseSession = async () => {
  clearSessionUser();
  try {
    await firebaseSignOut();
  } catch (error) {
    console.warn('[AUTH] Failed to rollback Firebase session cleanly:', error);
  } finally {
    publishAuthTransition(false);
  }
};

/**
 * Helper to make API requests
 */
const apiRequest = async (
  url: string,
  body: Record<string, unknown> = {},
  method: 'POST' | 'DELETE' | 'GET' | 'PUT' = 'POST',
): Promise<AuthResponse> => {
  try {
    const rawIdToken =
      typeof body.idToken === 'string' ? body.idToken.trim() : '';

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (rawIdToken) {
      headers.Authorization = `Bearer ${rawIdToken}`;
    } else {
      const currentUser = auth().currentUser;
      if (currentUser) {
        const token = await currentUser.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      }
    }

    const response = await fetch(url, {
      method,
      headers,
      ...(method !== 'GET' && Object.keys(body).length > 0
        ? { body: JSON.stringify(body) }
        : {}),
    });

    const data: AuthResponse = await response.json();

    if (!response.ok && !data.success) {
      const error: Error & { errorCode?: string; status?: number } = new Error(
        data.message || 'API request failed',
      );
      error.errorCode = data.errorCode;
      error.status = response.status;
      throw error;
    }

    if (data.appSettings) {
      primeAppSettingsCache(data.appSettings);
    }

    if (response.ok && data.user) {
      publishSessionUser(data.user);
    }

    return data;
  } catch (error: any) {
    if (error.message === 'Network request failed') {
      throw new Error(
        'Unable to connect to server. Please check your internet connection.',
      );
    }
    throw error;
  }
};

export const registerUser = async (
  name: string,
  email: string,
  idToken: string,
  referralCode?: string,
  fcmToken?: string,
): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.REGISTER, {
    name: name.trim(),
    email: email.toLowerCase().trim(),
    idToken,
    provider: 'email',
    referralCode: referralCode?.trim().toUpperCase() || undefined,
    fcmToken: fcmToken?.trim() || undefined,
  });
};

export const loginUser = async (
  email: string,
  idToken: string,
  fcmToken?: string,
): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.LOGIN, {
    email: email.toLowerCase().trim(),
    idToken,
    fcmToken: fcmToken?.trim() || undefined,
  });
};

export const googleAuthUser = async (
  name: string,
  email: string,
  idToken: string,
  referralCode?: string,
  fcmToken?: string,
): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.GOOGLE, {
    name: name.trim(),
    email: email.toLowerCase().trim(),
    idToken,
    provider: 'google',
    referralCode: referralCode?.trim().toUpperCase() || undefined,
    fcmToken: fcmToken?.trim() || undefined,
  });
};

export const deactivateAccount = async (): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.DEACTIVATE, {}, 'DELETE');
};

export const acceptTerms = async (): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.ACCEPT_TERMS, {}, 'POST');
};

export const recordLogout = async (): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.LOGOUT, {}, 'POST');
};

export const syncPushToken = async (fcmToken: string): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.PUSH_TOKEN, {
    fcmToken: fcmToken.trim(),
  }, 'POST');
};

export type VerifySessionResult =
  | { kind: 'valid'; user: UserData | null }
  | { kind: 'invalid'; status: number }
  | { kind: 'network-error' };

export const verifyCurrentUser = async (): Promise<VerifySessionResult> => {
  const currentUser = auth().currentUser;
  if (!currentUser) return { kind: 'invalid', status: 401 };

  try {
    const token = await currentUser.getIdToken();
    const response = await fetch(API_ENDPOINTS.ME, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.ok) {
      const data: AuthResponse = await response.json();
      if (data.appSettings) {
        primeAppSettingsCache(data.appSettings);
      }
      publishSessionUser(data.user);
      return { kind: 'valid', user: normalizeSessionUser(data.user) };
    }

    if (response.status === 401 || response.status === 403 || response.status === 404) {
      return { kind: 'invalid', status: response.status };
    }

    return { kind: 'network-error' };
  } catch {
    return { kind: 'network-error' };
  }
};
