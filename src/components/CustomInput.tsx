/**
 * CustomInput Component
 * Reusable text input with validation error display
 */

import React from 'react';
import {
  View,
  TextInput,
  Text,
  TextInputProps,
  ViewStyle,
} from 'react-native';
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
  ...textInputProps
}) => {
  const hasError = touched && !!error;
  const isValid = touched && !error && textInputProps.value !== '';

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
          style={[styles.input, icon ? styles.inputWithIcon : null]}
          placeholderTextColor={COLORS.textMuted}
          selectionColor={COLORS.primary}
          {...textInputProps}
        />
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
