import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../utils/constants';

export const styles = StyleSheet.create({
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
  inputWithTrailingAction: {
    paddingRight: SPACING.sm,
  },
  trailingAction: {
    paddingHorizontal: SPACING.md,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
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
