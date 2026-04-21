/**
 * CustomInput Component
 * Reusable text input with validation error display and optional
 * password visibility toggle.
 */

import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TextInputProps,
  ViewStyle,
  Pressable,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../utils/constants';
import { styles } from './CustomInputStyles';

interface CustomInputProps extends TextInputProps {
  label: string;
  error?: string;
  touched?: boolean;
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  error,
  touched = false,
  icon,
  containerStyle,
  secureTextEntry,
  ...textInputProps
}) => {
  const hasError = touched && !!error;
  const isValid = touched && !error && textInputProps.value !== '';
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isSecureField = !!secureTextEntry;
  const shouldObscure = isSecureField && !passwordVisible;

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[
          styles.inputWrapper,
          hasError && styles.inputWrapperError,
          isValid && styles.inputWrapperValid,
        ]}
      >
        {icon && <View style={styles.iconContainer}>{icon}</View>}

        <TextInput
          style={[
            styles.input,
            icon ? styles.inputWithIcon : null,
            isSecureField ? styles.inputWithTrailingAction : null,
          ]}
          placeholderTextColor={COLORS.textMuted}
          selectionColor={COLORS.primary}
          secureTextEntry={shouldObscure}
          {...textInputProps}
        />

        {isSecureField && (
          <Pressable
            style={styles.trailingAction}
            onPress={() => setPasswordVisible(v => !v)}
            accessibilityRole="button"
            accessibilityLabel={
              passwordVisible ? 'Hide password' : 'Show password'
            }
            hitSlop={10}
          >
            <MaterialCommunityIcons
              name={passwordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color={COLORS.textSecondary}
            />
          </Pressable>
        )}
      </View>

      {hasError && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {isValid && (
        <View style={styles.successContainer}>
          <Text style={styles.successIcon}>✓</Text>
          <Text style={styles.successText}>Looks good!</Text>
        </View>
      )}
    </View>
  );
};

export default CustomInput;
