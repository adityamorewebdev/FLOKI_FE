/**
 * CustomButton Component
 * Reusable button with loading state, disabled state, and variants
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/constants';

interface CustomButtonProps {
  /** Button label text */
  title: string;
  /** Press handler */
  onPress: () => void;
  /** Loading state — shows spinner and disables button */
  loading?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Button variant */
  variant?: 'primary' | 'google' | 'outline' | 'text';
  /** Icon component to render before label */
  icon?: React.ReactNode;
  /** Additional container styles */
  style?: ViewStyle;
  /** Additional text styles */
  textStyle?: TextStyle;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  icon,
  style,
  textStyle,
}) => {
  const isDisabled = disabled || loading;

  const getButtonStyle = (): ViewStyle[] => {
    const baseStyles: ViewStyle[] = [styles.button];

    switch (variant) {
      case 'google':
        baseStyles.push(styles.googleButton);
        break;
      case 'outline':
        baseStyles.push(styles.outlineButton);
        break;
      case 'text':
        baseStyles.push(styles.textButton);
        break;
      default:
        baseStyles.push(styles.primaryButton);
    }

    if (isDisabled) {
      baseStyles.push(styles.disabledButton);
    }

    if (style) {
      baseStyles.push(style);
    }

    return baseStyles;
  };

  const getTextStyle = (): TextStyle[] => {
    const baseStyles: TextStyle[] = [styles.buttonText];

    switch (variant) {
      case 'google':
        baseStyles.push(styles.googleButtonText);
        break;
      case 'outline':
        baseStyles.push(styles.outlineButtonText);
        break;
      case 'text':
        baseStyles.push(styles.textButtonText);
        break;
      default:
        baseStyles.push(styles.primaryButtonText);
    }

    if (isDisabled) {
      baseStyles.push(styles.disabledButtonText);
    }

    if (textStyle) {
      baseStyles.push(textStyle);
    }

    return baseStyles;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' ? COLORS.primary : COLORS.white}
        />
      ) : (
        <View style={styles.contentContainer}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={getTextStyle()}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 54,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: SPACING.sm,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: SPACING.md,
  },

  // === Primary ===
  primaryButton: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: COLORS.textOnPrimary,
  },

  // === Google ===
  googleButton: {
    backgroundColor: COLORS.googleRed,
    shadowColor: COLORS.googleRed,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  googleButtonText: {
    color: COLORS.white,
  },

  // === Outline ===
  outlineButton: {
    backgroundColor: COLORS.transparent,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  outlineButtonText: {
    color: COLORS.primary,
  },

  // === Text ===
  textButton: {
    backgroundColor: COLORS.transparent,
    height: 40,
  },
  textButtonText: {
    color: COLORS.primary,
    fontSize: FONTS.sizes.sm,
  },

  // === Disabled ===
  disabledButton: {
    opacity: 0.5,
    shadowOpacity: 0,
    elevation: 0,
  },
  disabledButtonText: {
    opacity: 0.7,
  },

  // === Text ===
  buttonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    letterSpacing: 0.5,
  },
});

export default CustomButton;
