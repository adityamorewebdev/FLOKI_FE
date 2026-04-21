/**
 * Auth Service
 * Handles communication with the backend API
 * Syncs Firebase-authenticated users with MongoDB
 */

import auth from '@react-native-firebase/auth';
import { API_ENDPOINTS } from '../utils/constants';
import { AuthResponse } from '../types/authTypes';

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
      // Try to get token from Firebase if not provided in body (for protected routes)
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
      throw new Error(data.message || 'API request failed');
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

/**
 * Register a new user in MongoDB after Firebase signup
 */
export const registerUser = async (
  name: string,
  email: string,
  idToken: string,
  referralCode?: string,
): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.REGISTER, {
    name: name.trim(),
    email: email.toLowerCase().trim(),
    idToken,
    provider: 'email',
    referralCode: referralCode?.trim().toUpperCase() || undefined,
  });
};

/**
 * Login user — verify in MongoDB after Firebase login
 */
export const loginUser = async (
  email: string,
  idToken: string,
): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.LOGIN, {
    email: email.toLowerCase().trim(),
    idToken,
  });
};

/**
 * Google Sign-In — find or create user in MongoDB
 */
export const googleAuthUser = async (
  name: string,
  email: string,
  idToken: string,
  referralCode?: string,
): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.GOOGLE, {
    name: name.trim(),
    email: email.toLowerCase().trim(),
    idToken,
    provider: 'google',
    referralCode: referralCode?.trim().toUpperCase() || undefined,
  });
};

/**
 * Deactivate user account
 */
export const deactivateAccount = async (): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.DEACTIVATE, {}, 'DELETE');
};
