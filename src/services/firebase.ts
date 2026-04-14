/**
 * Firebase Service
 * Handles all Firebase Authentication operations
 * - Email/Password signup & login
 * - Google Sign-In
 * - Error message mapping
 */

import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { getFirebaseErrorMessage } from '../utils/constants';

// ========================
// Email/Password Auth
// ========================

/**
 * Create a new user with email and password in Firebase
 * @returns Firebase User object
 */
export const firebaseSignUp = async (
  email: string,
  password: string,
): Promise<FirebaseAuthTypes.User> => {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(
      email,
      password,
    );
    return userCredential.user;
  } catch (error: any) {
    throw new Error(getFirebaseErrorMessage(error.code));
  }
};

/**
 * Sign in an existing user with email and password
 * @returns Firebase User object
 */
export const firebaseSignIn = async (
  email: string,
  password: string,
): Promise<FirebaseAuthTypes.User> => {
  try {
    const userCredential = await auth().signInWithEmailAndPassword(
      email,
      password,
    );
    return userCredential.user;
  } catch (error: any) {
    throw new Error(getFirebaseErrorMessage(error.code));
  }
};

// ========================
// Google Sign-In
// ========================

/**
 * Configure Google Sign-In
 * Call this once during app initialization
 * @param webClientId - Web client ID from Firebase Console
 */
export const configureGoogleSignIn = (webClientId: string): void => {
  GoogleSignin.configure({
    webClientId,
    offlineAccess: true,
  });
};

/**
 * Sign in with Google
 * Opens Google Sign-In modal, then authenticates with Firebase
 * @returns Firebase User object
 */
export const firebaseGoogleSignIn =
  async (): Promise<FirebaseAuthTypes.User> => {
    try {
      // Check if play services are available
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      // Get the user's Google credentials
      const response = await GoogleSignin.signIn();
      const googleIdToken =
        response.idToken || (response as any).data?.idToken || '';

      if (!googleIdToken) {
        throw new Error('Google Sign-In failed: No ID token returned');
      }

      // Create a Firebase credential with the Google ID token
      const googleCredential =
        auth.GoogleAuthProvider.credential(googleIdToken);

      // Sign in to Firebase with the Google credential
      const userCredential = await auth().signInWithCredential(
        googleCredential,
      );
      return userCredential.user;
    } catch (error: any) {
      // Handle specific Google Sign-In errors
      if (error.code === 'SIGN_IN_CANCELLED') {
        throw new Error('Google Sign-In was cancelled');
      }
      if (error.code === 'IN_PROGRESS') {
        throw new Error('Google Sign-In is already in progress');
      }
      if (error.code === 'PLAY_SERVICES_NOT_AVAILABLE') {
        throw new Error('Google Play Services is not available on this device');
      }

      // Firebase auth errors
      if (error.code && error.code.startsWith('auth/')) {
        throw new Error(getFirebaseErrorMessage(error.code));
      }

      throw new Error(
        error.message || 'Google Sign-In failed. Please try again.',
      );
    }
  };

/**
 * Retrieve a fresh Firebase ID token and validate its basic JWT shape
 */
export const getFreshFirebaseIdToken = async (
  user: FirebaseAuthTypes.User,
): Promise<string> => {
  const idToken = (await user.getIdToken(true)).trim();
  const parts = idToken.split('.');

  if (parts.length !== 3 || parts.some(part => !part)) {
    throw new Error(
      'Firebase returned an invalid ID token. Please sign in again.',
    );
  }

  return idToken;
};

// ========================
// Sign Out
// ========================

/**
 * Sign out from Firebase and Google
 */
export const firebaseSignOut = async (): Promise<void> => {
  try {
    // Sign out from Google if signed in with Google
    try {
      await GoogleSignin.signOut();
    } catch {
      // Ignore if not signed in with Google
    }

    // Sign out from Firebase
    await auth().signOut();
  } catch (error: any) {
    throw new Error('Failed to sign out. Please try again.');
  }
};

/**
 * Get current Firebase user
 */
export const getCurrentUser = (): FirebaseAuthTypes.User | null => {
  return auth().currentUser;
};
