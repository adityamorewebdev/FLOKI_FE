/**
 * Auth Service
 * Handles communication with the backend API
 * Syncs Firebase-authenticated users with MongoDB
 */

import { API_ENDPOINTS } from '../utils/constants';
import { AuthResponse } from '../types/authTypes';

/**
 * Helper to make API requests
 */
const apiRequest = async (
  url: string,
  body: Record<string, unknown>,
): Promise<AuthResponse> => {
  try {
    const rawIdToken =
      typeof body.idToken === 'string' ? body.idToken.trim() : '';

    if (rawIdToken) {
      const parts = rawIdToken.split('.');
      if (parts.length !== 3 || parts.some(part => !part)) {
        throw new Error(
          'The app is not holding a valid Firebase ID token. Please sign in again.',
        );
      }
      body = {
        ...body,
        idToken: rawIdToken,
      };
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(rawIdToken ? { Authorization: `Bearer ${rawIdToken}` } : {}),
      },
      body: JSON.stringify(body),
    });

    const data: AuthResponse = await response.json();

    if (!response.ok && !data.success) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error: any) {
    // Network error handling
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
 * @param name - User's full name
 * @param email - User's email (lowercase)
 * @param idToken - Firebase ID Token for backend verification
 */
export const registerUser = async (
  name: string,
  email: string,
  idToken: string,
): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.REGISTER, {
    name: name.trim(),
    email: email.toLowerCase().trim(),
    idToken,
    provider: 'email',
  });
};

/**
 * Login user — verify in MongoDB after Firebase login
 * @param email - User's email (lowercase)
 * @param idToken - Firebase ID Token for backend verification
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
 * @param name - User's display name from Google
 * @param email - User's email from Google
 * @param idToken - Firebase ID Token for backend verification
 */
export const googleAuthUser = async (
  name: string,
  email: string,
  idToken: string,
): Promise<AuthResponse> => {
  return apiRequest(API_ENDPOINTS.GOOGLE, {
    name: name.trim(),
    email: email.toLowerCase().trim(),
    idToken,
    provider: 'google',
  });
};
