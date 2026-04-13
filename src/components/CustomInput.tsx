/**
 * CustomInput Component
 * Reusable text input with validation error display
 * Supports real-time validation and error highlighting
 */

import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/constants';

interface CustomInputProps extends TextInputProps {
  /** Label above the input */
  label: string;
  /** Error message to display below the input */
  error?: string;
  /** Whether the field has been touched/interacted with */
  touched?: boolean;
  /** Icon component to render on the left */
  icon?: React.ReactNode;
  /** Additional container styles */
  containerStyle?: ViewStyle;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  error,
  touched = false,
  icon,
  containerStyle,
  ...textInputProps
}) => {
  const hasError = touched && !!error;
  const isValid = touched && !error && textInputProps.value !== '';

  return (
    <View style={[styles.container, containerStyle]}>
      {/* Label */}
      <Text style={styles.label}>{label}</Text>

      {/* Input Container */}
      <View
        style={[
          styles.inputWrapper,
          hasError && styles.inputWrapperError,
          isValid && styles.inputWrapperValid,
        ]}
      >
        {/* Optional Icon */}
        {icon && <View style={styles.iconContainer}>{icon}</View>}

        {/* Text Input */}
        <TextInput
          style={[styles.input, icon ? styles.inputWithIcon : null]}
          placeholderTextColor={COLORS.textMuted}
          selectionColor={COLORS.primary}
          {...textInputProps}
        />
      </View>

      {/* Error Message */}
      {hasError && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Success Indicator */}
      {isValid && (
        <View style={styles.successContainer}>
          <Text style={styles.successIcon}>✓</Text>
          <Text style={styles.successText}>Looks good!</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.semibold,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  inputWrapperError: {
    borderColor: COLORS.borderError,
    backgroundColor: COLORS.errorBackground,
  },
  inputWrapperValid: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.successBackground,
  },
  iconContainer: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.xs,
  },
  input: {
    flex: 1,
    height: 52,
    paddingHorizontal: SPACING.lg,
    fontSize: FONTS.sizes.md,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.regular,
  },
  inputWithIcon: {
    paddingLeft: SPACING.sm,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
    paddingHorizontal: SPACING.xs,
  },
  errorIcon: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.error,
    marginRight: SPACING.xs,
  },
  errorText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.error,
    fontWeight: FONTS.weights.medium,
    flex: 1,
  },
  successContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
    paddingHorizontal: SPACING.xs,
  },
  successIcon: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.success,
    marginRight: SPACING.xs,
  },
  successText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.success,
    fontWeight: FONTS.weights.medium,
  },
});

export default CustomInput;
