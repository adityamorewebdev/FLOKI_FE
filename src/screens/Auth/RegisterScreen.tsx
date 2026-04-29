/**
 * RegisterScreen
 * Email/Password registration with strict validation
 * Also supports Google Sign-In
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
import { getDevicePushToken } from '../../services/notificationService';

type RegisterScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'>;
};

const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleFullNameChange = useCallback((text: string) => {
    setFullName(text);
    setApiError('');
    setErrors(prev => ({ ...prev, name: validateName(text) }));
  }, []);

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

  const handleBlur = useCallback((field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  }, []);

  const handleRegister = async () => {
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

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

    if (nameErr || emailErr || passErr || confirmPassErr) {
      return;
    }

    setLoading(true);
    setApiError('');
    setSuccessMessage('');

    try {
      setAuthTransitionPending(true);
      const firebaseUser = await firebaseSignUp(email, password);
      const idToken = await getFreshFirebaseIdToken(firebaseUser);
      const fcmToken = await getDevicePushToken().catch(() => '');

      const response = await registerUser(
        fullName.trim(),
        email.toLowerCase().trim(),
        idToken,
        referralCode,
        fcmToken,
      );

      if (response.success) {
        setSuccessMessage('Account created successfully!');
      }
    } catch (error: any) {
      await rollbackFirebaseSession();
      setApiError(error.message || 'Registration failed. Please try again.');
    } finally {
      setAuthTransitionPending(false);
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setApiError('');
    setSuccessMessage('');

    try {
      setAuthTransitionPending(true);
      const firebaseUser = await firebaseGoogleSignIn();
      const idToken = await getFreshFirebaseIdToken(firebaseUser);
      const fcmToken = await getDevicePushToken().catch(() => '');

      const response = await googleAuthUser(
        firebaseUser.displayName || '',
        firebaseUser.email || '',
        idToken,
        referralCode,
        fcmToken,
      );

      if (response.success) {
        setSuccessMessage('Signed in with Google successfully!');
      }
    } catch (error: any) {
      await rollbackFirebaseSession();
      setApiError(error.message || 'Google Sign-In failed. Please try again.');
    } finally {
      setAuthTransitionPending(false);
      setGoogleLoading(false);
    }
  };

  const isFormValid =
    !validateName(fullName) &&
    !validateEmail(email) &&
    !validatePassword(password) &&
    !validateConfirmPassword(password, confirmPassword);
  const isAnyLoading = loading || googleLoading;
  const isPrimaryDisabled = !isFormValid || isAnyLoading;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={premiumColors.ink} />

      <View pointerEvents="none" style={styles.bgLayer1} />
      <View pointerEvents="none" style={styles.bgLayer2} />
      <View pointerEvents="none" style={styles.glowTopRight} />
      <View pointerEvents="none" style={styles.glowBottomLeft} />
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
          <View style={styles.glassCard}>
            <View style={styles.innerHighlight} />
            <View pointerEvents="none" style={styles.innerBorder} />
            <View pointerEvents="none" style={[styles.corner, styles.cornerTopLeft]} />
            <View pointerEvents="none" style={[styles.corner, styles.cornerTopRight]} />
            <View pointerEvents="none" style={[styles.corner, styles.cornerBottomLeft]} />
            <View pointerEvents="none" style={[styles.corner, styles.cornerBottomRight]} />

            <View style={styles.headerContainer}>
              <Text style={styles.headerAccent}>GET STARTED</Text>
              <Text style={styles.headerTitle}>Create Account</Text>
              <Text style={styles.headerSubtitle}>
                Sign up to start your journey with Floki
              </Text>
            </View>

            {apiError ? (
              <View style={styles.errorAlert}>
                <Text style={styles.errorAlertIcon}>X</Text>
                <Text style={styles.errorAlertText}>{apiError}</Text>
              </View>
            ) : null}

            {successMessage ? (
              <View style={styles.successAlert}>
                <Text style={styles.successAlertIcon}>OK</Text>
                <Text style={styles.successAlertText}>{successMessage}</Text>
              </View>
            ) : null}

            <View style={styles.formContainer}>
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

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Sign up with</Text>
              <View style={styles.dividerLine} />
            </View>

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
        message={googleLoading ? 'Signing in with Google...' : 'Creating your account...'}
      />
    </View>
  );
};

export default RegisterScreen;
