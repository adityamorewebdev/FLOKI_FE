/**
 * CustomButton Component
 * Reusable button with loading state, disabled state, and variants
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { COLORS } from '../utils/constants';
import { styles } from './CustomButtonStyles';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'google' | 'outline' | 'text';
  icon?: React.ReactNode;
  style?: ViewStyle;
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

export default CustomButton;
