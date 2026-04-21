/**
 * RegisterStyles
 * Premium navy + gold glassmorphism aesthetic for RegisterScreen.
 * Pure React Native — no native gradient dependencies.
 */

import { StyleSheet } from 'react-native';
import { FONTS, SPACING, BORDER_RADIUS } from '../../utils/constants';
import { palette, premiumColors } from '../../theme';

const styles = StyleSheet.create({
  // === Root ===
  container: {
    flex: 1,
    backgroundColor: premiumColors.ink,
  },
  flex1: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.xxxl,
    paddingTop: SPACING.xxxl,
    paddingBottom: SPACING.xl,
  },

  // === Background layers (simulated gradient) ===
  bgLayer1: {
    ...StyleSheet.absoluteFill,
    backgroundColor: premiumColors.navy,
    opacity: 0.6,
  },
  bgLayer2: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: premiumColors.deepNavy,
    opacity: 0.5,
  },

  // === Decorative glows ===
  glowTopRight: {
    position: 'absolute',
    top: 70,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 200,
    backgroundColor: premiumColors.gold,
    opacity: 0.1,
  },
  glowBottomLeft: {
    position: 'absolute',
    bottom: 120,
    left: -80,
    width: 220,
    height: 220,
    borderRadius: 220,
    backgroundColor: premiumColors.goldMuted,
    opacity: 0.08,
  },

  // === Decorative diagonal streaks ===
  line1: {
    position: 'absolute',
    top: 100,
    left: -80,
    width: 340,
    height: 1.5,
    backgroundColor: 'rgba(230, 200, 106, 0.7)',
    transform: [{ rotate: '28deg' }],
  },
  line2: {
    position: 'absolute',
    top: 220,
    right: -120,
    width: 420,
    height: 1.5,
    backgroundColor: 'rgba(212, 175, 55, 0.55)',
    transform: [{ rotate: '-42deg' }],
  },
  line3: {
    position: 'absolute',
    bottom: 140,
    right: -70,
    width: 280,
    height: 1,
    backgroundColor: 'rgba(255, 232, 160, 0.45)',
    transform: [{ rotate: '-48deg' }],
  },

  // === Glass card ===
  glassCard: {
    width: '100%',
    maxWidth: 360,
    alignSelf: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: BORDER_RADIUS.xl,
    paddingHorizontal: 18,
    paddingVertical: 18,
    backgroundColor: 'rgba(10, 18, 38, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.34)',
  },
  innerHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: premiumColors.panelHighlight,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
  },
  innerBorder: {
    position: 'absolute',
    top: 8,
    right: 8,
    bottom: 8,
    left: 8,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(245, 231, 178, 0.16)',
  },
  corner: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderColor: 'rgba(230, 200, 106, 0.78)',
  },
  cornerTopLeft: {
    top: 10,
    left: 10,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderTopLeftRadius: BORDER_RADIUS.md,
  },
  cornerTopRight: {
    top: 10,
    right: 10,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderTopRightRadius: BORDER_RADIUS.md,
  },
  cornerBottomLeft: {
    bottom: 10,
    left: 10,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderBottomLeftRadius: BORDER_RADIUS.md,
  },
  cornerBottomRight: {
    right: 10,
    bottom: 10,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderBottomRightRadius: BORDER_RADIUS.md,
  },

  // === Header ===
  headerContainer: {
    marginBottom: SPACING.md,
  },
  headerAccent: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
    color: premiumColors.goldLight,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: SPACING.xs,
  },
  headerTitle: {
    color: palette.wheat,
    fontSize: FONTS.sizes.xxxl,
    fontWeight: FONTS.weights.extrabold,
    marginBottom: SPACING.xs,
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: FONTS.sizes.sm,
    lineHeight: 20,
  },

  // === Form ===
  formContainer: {
    marginBottom: SPACING.sm,
  },

  // === Primary gold button ===
  registerButton: {
    width: '78%',
    height: 44,
    alignSelf: 'center',
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: premiumColors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
    shadowColor: premiumColors.goldLight,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.22,
    shadowRadius: 6,
    elevation: 4,
  },
  registerButtonText: {
    color: premiumColors.navy,
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    letterSpacing: 0.5,
  },
  registerButtonDisabled: {
    opacity: 0.5,
  },

  // === Divider ===
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(230, 200, 106, 0.18)',
  },
  dividerText: {
    marginHorizontal: SPACING.lg,
    fontSize: FONTS.sizes.xs,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: FONTS.weights.medium,
  },

  // === Google ===
  googleButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
    backgroundColor: palette.shadow,
    borderWidth: 1.5,
    borderColor: palette.amberBand,
    shadowColor: palette.amberBand,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.46,
    shadowRadius: 10,
    elevation: 6,
  },
  googleButtonCore: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(8, 12, 18, 0.96)',
    borderWidth: 1,
    borderColor: 'rgba(255, 210, 94, 0.38)',
  },
  googleButtonDisabled: {
    opacity: 0.5,
    shadowOpacity: 0,
    elevation: 0,
  },

  // === Error Alert ===
  errorAlert: {
    backgroundColor: 'rgba(255, 107, 107, 0.12)',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.25)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  errorAlertIcon: {
    fontSize: FONTS.sizes.sm,
    marginRight: SPACING.sm,
  },
  errorAlertText: {
    flex: 1,
    fontSize: FONTS.sizes.xs,
    color: palette.errorRedLight,
    fontWeight: FONTS.weights.medium,
    lineHeight: 18,
  },

  // === Success Alert ===
  successAlert: {
    backgroundColor: 'rgba(81, 207, 102, 0.12)',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(81, 207, 102, 0.25)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  successAlertIcon: {
    fontSize: FONTS.sizes.sm,
    marginRight: SPACING.sm,
  },
  successAlertText: {
    flex: 1,
    fontSize: FONTS.sizes.xs,
    color: palette.successGreenLight,
    fontWeight: FONTS.weights.medium,
    lineHeight: 18,
  },

  // === Footer ===
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  footerText: {
    fontSize: FONTS.sizes.sm,
    color: 'rgba(255,255,255,0.65)',
  },
  footerLink: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: premiumColors.goldLight,
    marginLeft: SPACING.xs,
  },
});

export default styles;
