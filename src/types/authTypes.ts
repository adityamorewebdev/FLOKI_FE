/**
 * Auth Types
 * Type definitions for authentication flow
 */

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
  provider: 'email' | 'google';
  createdAt: string;
  updatedAt: string;
}

// Backend API response
export interface AuthResponse {
  success: boolean;
  message: string;
  user?: UserData;
  errors?: string[];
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
  Menu: {
    section: string;
  };
};
