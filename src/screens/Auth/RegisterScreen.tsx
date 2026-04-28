/**
 * RegisterScreen
 * Email/Password registration with strict validation
 * Also supports Google Sign-In
 *
 * Flow: Validate → Firebase createUser → Get UID → Backend register → MongoDB
 */

import React, { useState, useCallback } from 'react';
import {
  ScrollView,
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList, FormErrors } from '../../types/authTypes';
import CustomInput from '../../components/CustomInput';
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
} from '../../utils/validators';
import {
  firebaseSignUp,
  firebaseGoogleSignIn,
  getFreshFirebaseIdToken,
} from '../../services/firebase';
import {
  googleAuthUser,
  registerUser,
  rollbackFirebaseSession,
  setAuthTransitionPending,
} from '../../services/authService';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LoadingScreen from '../../components/common/LoadingScreen';
import { palette, premiumColors } from '../../theme';
import styles from './RegisterStyles';

type RegisterScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'>;
};

const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  // === Form State ===
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // === UI State ===
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // ========================
  // Input Handlers
  // ========================

  /** Handle full name input */
  const handleFullNameChange = useCallback((text: string) => {
    setFullName(text);
    setApiError('');
    setErrors(prev => ({ ...prev, name: validateName(text) }));
  }, []);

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

  const handleReferralCodeChange = useCallback((text: string) => {
    setReferralCode(text.toUpperCase().replace(/[^A-Z0-9]/g, ''));
    setApiError('');
  }, []);

  /** Handle password input */
  const handlePasswordChange = useCallback(
    (text: string) => {
      setPassword(text);
      setApiError('');
      setErrors(prev => ({
        ...prev,
        password: validatePassword(text),
        confirmPassword: confirmPassword
          ? validateConfirmPassword(text, confirmPassword)
          : prev.confirmPassword,
      }));
    },
    [confirmPassword],
  );

  /** Handle confirm password input */
  const handleConfirmPasswordChange = useCallback(
    (text: string) => {
      setConfirmPassword(text);
      setApiError('');
      setErrors(prev => ({
        ...prev,
        confirmPassword: validateConfirmPassword(password, text),
      }));
    },
    [password],
  );

  /** Mark field as touched on blur */
  const handleBlur = useCallback((field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  // ========================
  // Auth Handlers
  // ========================

  /**
   * Email/Password Registration Flow
   * 1. Validate all fields
   * 2. Create user in Firebase
   * 3. Send to backend to store in MongoDB
   */
  const handleRegister = async () => {
    // Mark all fields as touched
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    // Validate all fields
    const nameErr = validateName(fullName);
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    const confirmPassErr = validateConfirmPassword(password, confirmPassword);

    setErrors({
      name: nameErr,
      email: emailErr,
      password: passErr,
      confirmPassword: confirmPassErr,
    });

    // Check if form is valid
    if (nameErr || emailErr || passErr || confirmPassErr) {
      return;
    }

    setLoading(true);
    setApiError('');
    setSuccessMessage('');

    try {
      setAuthTransitionPending(true);
      // Step 1: Create user in Firebase
      const firebaseUser = await firebaseSignUp(email, password);

      // Step 2: Get ID Token for backend verification
      const idToken = await getFreshFirebaseIdToken(firebaseUser);

      // Step 3: Store user in MongoDB via backend
      const response = await registerUser(
        fullName.trim(),
        email.toLowerCase().trim(),
        idToken,
        referralCode,
      );

      if (response.success) {
        setSuccessMessage('Account created successfully! 🎉');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Rewards' }],
        });
      }
    } catch (error: any) {
      await rollbackFirebaseSession();
      setApiError(error.message || 'Registration failed. Please try again.');
    } finally {
      setAuthTransitionPending(false);
      setLoading(false);
    }
  };

  /**
   * Google Sign-In Flow
   * 1. Open Google Sign-In modal
   * 2. Authenticate with Firebase
   * 3. Send to backend to store/find in MongoDB
   */
  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setApiError('');
    setSuccessMessage('');

    try {
      setAuthTransitionPending(true);
      // Step 1 & 2: Google Sign-In + Firebase Auth
      const firebaseUser = await firebaseGoogleSignIn();

      // Step 3: Get ID Token for backend verification
      const idToken = await getFreshFirebaseIdToken(firebaseUser);

      // Step 4: Sync with backend
      const response = await googleAuthUser(
        firebaseUser.displayName || '',
        firebaseUser.email || '',
        idToken,
        referralCode,
      );

      if (response.success) {
        setSuccessMessage('Signed in with Google successfully! 🎉');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Rewards' }],
        });
      }
    } catch (error: any) {
      await rollbackFirebaseSession();
      setApiError(error.message || 'Google Sign-In failed. Please try again.');
    } finally {
      setAuthTransitionPending(false);
      setGoogleLoading(false);
    }
  };

  // ========================
  // Derived State
  // ========================

  const isFormValid =
    !validateName(fullName) &&
    !validateEmail(email) &&
    !validatePassword(password) &&
    !validateConfirmPassword(password, confirmPassword);
  const isAnyLoading = loading || googleLoading;
  const isPrimaryDisabled = !isFormValid || isAnyLoading;

  // ========================
  // Render
  // ========================

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={premiumColors.ink} />

      {/* Background layers */}
      <View pointerEvents="none" style={styles.bgLayer1} />
      <View pointerEvents="none" style={styles.bgLayer2} />

      {/* Soft golden glows */}
      <View pointerEvents="none" style={styles.glowTopRight} />
      <View pointerEvents="none" style={styles.glowBottomLeft} />

      {/* Decorative diagonal streaks */}
      <View pointerEvents="none" style={styles.line1} />
      <View pointerEvents="none" style={styles.line2} />
      <View pointerEvents="none" style={styles.line3} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex1}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Glass card */}
          <View style={styles.glassCard}>
            <View style={styles.innerHighlight} />
            <View pointerEvents="none" style={styles.innerBorder} />
            <View
              pointerEvents="none"
              style={[styles.corner, styles.cornerTopLeft]}
            />
            <View
              pointerEvents="none"
              style={[styles.corner, styles.cornerTopRight]}
            />
            <View
              pointerEvents="none"
              style={[styles.corner, styles.cornerBottomLeft]}
            />
            <View
              pointerEvents="none"
              style={[styles.corner, styles.cornerBottomRight]}
            />

            {/* Header */}
            <View style={styles.headerContainer}>
              <Text style={styles.headerAccent}>GET STARTED</Text>
              <Text style={styles.headerTitle}>Create Account</Text>
              <Text style={styles.headerSubtitle}>
                Sign up to start your journey with Floki
              </Text>
            </View>

            {/* Error Alert */}
            {apiError ? (
              <View style={styles.errorAlert}>
                <Text style={styles.errorAlertIcon}>❌</Text>
                <Text style={styles.errorAlertText}>{apiError}</Text>
              </View>
            ) : null}

            {/* Success Alert */}
            {successMessage ? (
              <View style={styles.successAlert}>
                <Text style={styles.successAlertIcon}>✅</Text>
                <Text style={styles.successAlertText}>{successMessage}</Text>
              </View>
            ) : null}

            {/* Registration Form */}
            <View style={styles.formContainer}>
              {/* Full Name Input */}
              <CustomInput
                label="Full Name"
                placeholder="Enter your full name"
                value={fullName}
                onChangeText={handleFullNameChange}
                onBlur={() => handleBlur('name')}
                error={errors.name}
                touched={touched.name}
                autoCapitalize="words"
                autoCorrect={false}
                autoComplete="name"
                editable={!isAnyLoading}
              />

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
                placeholder="Create a strong password"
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

              {/* Confirm Password Input */}
              <CustomInput
                label="Confirm Password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChangeText={handleConfirmPasswordChange}
                onBlur={() => handleBlur('confirmPassword')}
                error={errors.confirmPassword}
                touched={touched.confirmPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isAnyLoading}
              />
            </View>

            <CustomInput
              label="Referral Code (Optional)"
              placeholder="Optional invite code"
              value={referralCode}
              onChangeText={handleReferralCodeChange}
              autoCapitalize="characters"
              autoCorrect={false}
              editable={!isAnyLoading}
            />

            {/* Register Button — solid gold */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleRegister}
              disabled={isPrimaryDisabled}
              style={[
                styles.registerButton,
                isPrimaryDisabled && styles.registerButtonDisabled,
              ]}
            >
              {loading ? (
                <ActivityIndicator size="small" color={premiumColors.navy} />
              ) : (
                <Text style={styles.registerButtonText}>Create Account</Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Sign up with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Google Sign-In Button */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleGoogleSignIn}
              disabled={isAnyLoading}
              style={[
                styles.googleButton,
                isAnyLoading && styles.googleButtonDisabled,
              ]}
            >
              <View style={styles.googleButtonCore}>
                {googleLoading ? (
                  <ActivityIndicator size="small" color={premiumColors.goldLight} />
                ) : (
                  <MaterialCommunityIcons
                    name="google"
                    size={26}
                    color={palette.white}
                  />
                )}
              </View>
            </TouchableOpacity>

            {/* Footer — Navigate to Login */}
            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Already have an account?</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                disabled={isAnyLoading}
              >
                <Text style={styles.footerLink}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <LoadingScreen
        visible={isAnyLoading}
        overlay
        message={googleLoading ? 'Signing in with Google…' : 'Creating your account…'}
      />
    </View>
  );
};

export default RegisterScreen;
