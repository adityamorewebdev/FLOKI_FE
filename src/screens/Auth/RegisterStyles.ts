/**
 * RegisterStyles
 * Separate stylesheet for RegisterScreen
 */

import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../utils/constants';

const styles = StyleSheet.create({
  // === Layout ===
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.xxxxl,
    paddingBottom: SPACING.xxxl,
  },

  // === Header ===
  headerContainer: {
    marginBottom: SPACING.xxxl,
  },
  headerAccent: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: FONTS.weights.extrabold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  headerSubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },

  // === Form ===
  formContainer: {
    marginBottom: SPACING.xl,
  },

  // === Divider ===
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    marginHorizontal: SPACING.lg,
    fontSize: FONTS.sizes.sm,
    color: COLORS.textMuted,
    fontWeight: FONTS.weights.medium,
  },

  // === Google Button ===
  googleIcon: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.white,
  },

  // === Error Alert ===
  errorAlert: {
    backgroundColor: COLORS.errorBackground,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  errorAlertIcon: {
    fontSize: FONTS.sizes.lg,
    marginRight: SPACING.md,
  },
  errorAlertText: {
    flex: 1,
    fontSize: FONTS.sizes.sm,
    color: COLORS.error,
    fontWeight: FONTS.weights.medium,
    lineHeight: 20,
  },

  // === Success Alert ===
  successAlert: {
    backgroundColor: COLORS.successBackground,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    borderWidth: 1,
    borderColor: 'rgba(81, 207, 102, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  successAlertIcon: {
    fontSize: FONTS.sizes.lg,
    marginRight: SPACING.md,
  },
  successAlertText: {
    flex: 1,
    fontSize: FONTS.sizes.sm,
    color: COLORS.success,
    fontWeight: FONTS.weights.medium,
    lineHeight: 20,
  },

  // === Footer ===
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  footerText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  footerLink: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
    marginLeft: SPACING.xs,
  },
});

export default styles;
