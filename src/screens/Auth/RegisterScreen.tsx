/**
 * RegisterScreen
 * Email/Password registration with strict validation
 * Also supports Google Sign-In
 *
 * Flow: Validate → Firebase createUser → Get UID → Backend register → MongoDB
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
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList, FormErrors } from '../../types/authTypes';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  isRegisterFormValid,
} from '../../utils/validators';
import {
  firebaseSignUp,
  firebaseGoogleSignIn,
  getFreshFirebaseIdToken,
} from '../../services/firebase';
import { registerUser, googleAuthUser } from '../../services/authService';
import styles from './RegisterStyles';

type RegisterScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'>;
};

const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  // === Form State ===
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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

  /** Handle name input — only allow alphabets and spaces */
  const handleNameChange = useCallback((text: string) => {
    setName(text);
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
    const nameErr = validateName(name);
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
    if (!isRegisterFormValid(name, email, password, confirmPassword)) {
      return;
    }

    setLoading(true);
    setApiError('');
    setSuccessMessage('');

    try {
      // Step 1: Create user in Firebase
      const firebaseUser = await firebaseSignUp(email, password);

      // Step 2: Get ID Token for backend verification
      const idToken = await getFreshFirebaseIdToken(firebaseUser);

      // Step 3: Store user in MongoDB via backend
      const response = await registerUser(
        name.trim(),
        email.toLowerCase().trim(),
        idToken,
      );

      if (response.success) {
        setSuccessMessage('Account created successfully! 🎉');
        Alert.alert(
          'Registration Successful',
          'Your account has been created. You can now log in.',
          [
            {
              text: 'Go to Login',
              onPress: () => navigation.navigate('Login'),
            },
          ],
        );
      }
    } catch (error: any) {
      setApiError(error.message || 'Registration failed. Please try again.');
    } finally {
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
        setSuccessMessage('Signed in with Google successfully! 🎉');
        Alert.alert('Success', 'You are now signed in with Google!');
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

  const isFormValid = isRegisterFormValid(
    name,
    email,
    password,
    confirmPassword,
  );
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
            {/* Name Input */}
            <CustomInput
              label="Full Name"
              placeholder="Enter your full name"
              value={name}
              onChangeText={handleNameChange}
              onBlur={() => handleBlur('name')}
              error={errors.name}
              touched={touched.name}
              autoCapitalize="words"
              autoCorrect={false}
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

          {/* Register Button */}
          <CustomButton
            title="Create Account"
            onPress={handleRegister}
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
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;
