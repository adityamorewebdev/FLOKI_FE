import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/constants';

export const styles = StyleSheet.create({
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
