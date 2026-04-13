/**
 * LoginScreen
 * Email/Password login with validation
 * Also supports Google Sign-In
 *
 * Flow: Validate → Firebase signIn → Get UID → Backend verify → Fetch user
 */

import React, { useState, useCallback } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ToastAndroid,
} from 'react-native';

const showSuccessToast = (message: string) => {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.LONG);
  } else {
    Alert.alert('Success', message);
  }
};
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList, FormErrors } from '../../types/authTypes';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import {
  validateEmail,
  validatePassword,
  isLoginFormValid,
} from '../../utils/validators';
import {
  firebaseSignIn,
  firebaseGoogleSignIn,
  getFreshFirebaseIdToken,
} from '../../services/firebase';
import { loginUser, googleAuthUser } from '../../services/authService';
import styles from './LoginStyles';

type LoginScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
};

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  // === Form State ===
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // === UI State ===
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // ========================
  // Input Handlers
  // ========================

  /**
   * Handle email input — ENFORCE LOWERCASE
   * Automatically converts to lowercase while typing
   */
  const handleEmailChange = useCallback((text: string) => {
    const lowercaseEmail = text.toLowerCase();
    setEmail(lowercaseEmail);
    setApiError('');
    setErrors(prev => ({ ...prev, email: validateEmail(lowercaseEmail) }));
  }, []);

  /** Handle password input */
  const handlePasswordChange = useCallback((text: string) => {
    setPassword(text);
    setApiError('');
    setErrors(prev => ({ ...prev, password: validatePassword(text) }));
  }, []);

  /** Mark field as touched on blur */
  const handleBlur = useCallback((field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  // ========================
  // Auth Handlers
  // ========================

  /**
   * Email/Password Login Flow
   * 1. Validate fields
   * 2. Sign in with Firebase
   * 3. Verify with backend / fetch user from MongoDB
   */
  const handleLogin = async () => {
    // Mark all fields as touched
    setTouched({ email: true, password: true });

    // Validate all fields
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);

    setErrors({
      email: emailErr,
      password: passErr,
    });

    // Check if form is valid
    if (!isLoginFormValid(email, password)) {
      return;
    }

    setLoading(true);
    setApiError('');

    try {
      // Step 1: Sign in with Firebase
      const firebaseUser = await firebaseSignIn(email, password);

      // Step 2: Get ID Token for backend verification
      const idToken = await getFreshFirebaseIdToken(firebaseUser);

      // Step 3: Verify / fetch user from MongoDB
      const response = await loginUser(email.toLowerCase().trim(), idToken);

      if (response.success) {
        showSuccessToast(`Welcome back, ${response.user?.name}! 🎉`);
        // Navigate to Home or main app screen
      }
    } catch (error: any) {
      setApiError(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Google Sign-In Flow
   * 1. Open Google Sign-In modal
   * 2. Authenticate with Firebase
   * 3. Sync with backend (find or create)
   */
  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setApiError('');

    try {
      // Step 1 & 2: Google Sign-In + Firebase Auth
      const firebaseUser = await firebaseGoogleSignIn();

      // Step 3: Get ID Token for backend verification
      const idToken = await getFreshFirebaseIdToken(firebaseUser);

      // Step 4: Sync with backend
      const response = await googleAuthUser(
        firebaseUser.displayName || '',
        firebaseUser.email || '',
        idToken,
      );

      if (response.success) {
        showSuccessToast(`Welcome, ${response.user?.name}! 🎉`);
        // Navigate to Home or main app screen
      }
    } catch (error: any) {
      setApiError(error.message || 'Google Sign-In failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  // ========================
  // Derived State
  // ========================

  const isFormValid = isLoginFormValid(email, password);
  const isAnyLoading = loading || googleLoading;

  // ========================
  // Render
  // ========================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F23" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.safeArea}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.headerContainer}>
            <Text style={styles.headerAccent}>WELCOME BACK</Text>
            <Text style={styles.headerTitle}>Log In</Text>
            <Text style={styles.headerSubtitle}>
              Sign in to continue your journey with Floki
            </Text>
          </View>

          {/* Error Alert */}
          {apiError ? (
            <View style={styles.errorAlert}>
              <Text style={styles.errorAlertIcon}>❌</Text>
              <Text style={styles.errorAlertText}>{apiError}</Text>
            </View>
          ) : null}

          {/* Login Form */}
          <View style={styles.formContainer}>
            {/* Email Input — LOWERCASE ENFORCED */}
            <CustomInput
              label="Email Address"
              placeholder="enter your email"
              value={email}
              onChangeText={handleEmailChange}
              onBlur={() => handleBlur('email')}
              error={errors.email}
              touched={touched.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              editable={!isAnyLoading}
            />

            {/* Password Input */}
            <CustomInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={handlePasswordChange}
              onBlur={() => handleBlur('password')}
              error={errors.password}
              touched={touched.password}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isAnyLoading}
            />
          </View>

          {/* Login Button */}
          <CustomButton
            title="Log In"
            onPress={handleLogin}
            loading={loading}
            disabled={!isFormValid || isAnyLoading}
            variant="primary"
          />

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Google Sign-In Button */}
          <CustomButton
            title="Continue with Google"
            onPress={handleGoogleSignIn}
            loading={googleLoading}
            disabled={isAnyLoading}
            variant="google"
            icon={<Text style={styles.googleIcon}>G</Text>}
          />

          {/* Footer — Navigate to Register */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Don't have an account?</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Register')}
              disabled={isAnyLoading}
            >
              <Text style={styles.footerLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
