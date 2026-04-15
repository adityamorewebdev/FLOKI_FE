/**
 * Firebase service layer
 * Handles Firebase Authentication and Google Sign-In
 */

import auth, {FirebaseAuthTypes} from '@react-native-firebase/auth';
import {
  GoogleSignin,
  type SignInResponse,
} from '@react-native-google-signin/google-signin';
import {getFirebaseErrorMessage} from '../utils/constants';

// ========================
// Google Sign-In Config
// ========================

/**
 * Configure Google Sign-In
 * Must be called once on app startup
 */
export const configureGoogleSignIn = (webClientId: string): void => {
  GoogleSignin.configure({
    webClientId,
    offlineAccess: false,
  });
};

// ========================
// Email/Password Auth
// ========================

/**
 * Sign up with email/password
 */
export const firebaseSignUp = async (
  email: string,
  password: string,
): Promise<FirebaseAuthTypes.User> => {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(
      email.trim(),
      password,
    );
    return userCredential.user;
  } catch (error: any) {
    throw new Error(getFirebaseErrorMessage(error.code));
  }
};

/**
 * Sign in with email/password
 */
export const firebaseSignIn = async (
  email: string,
  password: string,
): Promise<FirebaseAuthTypes.User> => {
  try {
    const userCredential = await auth().signInWithEmailAndPassword(
      email.trim(),
      password,
    );
    return userCredential.user;
  } catch (error: any) {
    throw new Error(getFirebaseErrorMessage(error.code));
  }
};

const getGoogleIdToken = (response: SignInResponse): string => {
  if ('data' in response) {
    return response.data?.idToken ?? '';
  }

  return '';
};

/**
 * Sign in with Google
 * Opens Google Sign-In modal, then authenticates with Firebase
 * @returns Firebase User object
 */
export const firebaseGoogleSignIn =
  async (): Promise<FirebaseAuthTypes.User> => {
    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const response = await GoogleSignin.signIn();
      const googleIdToken = getGoogleIdToken(response);

      if (!googleIdToken) {
        throw new Error('Google Sign-In failed: No ID token returned');
      }

      const googleCredential =
        auth.GoogleAuthProvider.credential(googleIdToken);

      const userCredential = await auth().signInWithCredential(
        googleCredential,
      );
      return userCredential.user;
    } catch (error: any) {
      if (error.code === 'SIGN_IN_CANCELLED') {
        throw new Error('Google Sign-In was cancelled');
      }
      if (error.code === 'IN_PROGRESS') {
        throw new Error('Google Sign-In is already in progress');
      }
      if (error.code === 'PLAY_SERVICES_NOT_AVAILABLE') {
        throw new Error('Google Play Services is not available on this device');
      }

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
    try {
      await GoogleSignin.signOut();
    } catch {
      // Ignore if not signed in with Google
    }

    await auth().signOut();
  } catch {
    throw new Error('Failed to sign out. Please try again.');
  }
};

/**
 * Get current Firebase user
 */
export const getCurrentUser = (): FirebaseAuthTypes.User | null => {
  return auth().currentUser;
};
