import { StyleSheet } from 'react-native';
import {
  palette,
  colors,
  fontSize,
  fontWeight,
  letterSpacing,
  spacing,
  radii,
} from '../../theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl2,
    paddingTop: spacing.xl2,
    paddingBottom: 120,
  },
  section: {
    marginBottom: spacing.xl3,
  },

  // Total Earnings Card
  earningsCard: {
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.xl,
    backgroundColor: colors.background.surfaceAlt,
    overflow: 'hidden',
  },
  earningsBody: {
    paddingVertical: spacing.xl6,
    paddingHorizontal: spacing.xl6,
    alignItems: 'center',
  },
  earningsOverline: {
    fontSize: fontSize.xxs,
    fontWeight: fontWeight.bold,
    color: colors.text.muted,
    letterSpacing: letterSpacing.wider,
    textTransform: 'uppercase',
    marginBottom: spacing.xl,
  },
  earningsAmount: {
    fontSize: fontSize.displayLg,
    fontWeight: fontWeight.black,
    color: colors.brand.gold,
    letterSpacing: letterSpacing.tight,
    textAlign: 'center',
  },
  earningsAmountWrap: {
    width: '100%',
    alignItems: 'center',
    borderRadius: radii.md,
  },
  earningsTicker: {
    fontSize: fontSize.xl4,
    fontWeight: fontWeight.bold,
    color: colors.text.accent,
    letterSpacing: letterSpacing.wide,
    marginTop: spacing.sm,
  },
  earningsFooter: {
    backgroundColor: colors.overlay.goldFaint,
    paddingHorizontal: spacing.xl6,
    paddingVertical: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border.subtleAlt,
  },
  earningsFooterText: {
    fontSize: fontSize.xxs,
    color: colors.text.muted,
    letterSpacing: letterSpacing.wide,
    textTransform: 'uppercase',
    fontWeight: fontWeight.medium,
  },

  // Locked Button
  lockedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl4,
    paddingHorizontal: spacing.xl6,
    borderRadius: radii.xl,
    backgroundColor: colors.brand.gold,
    borderWidth: 1,
    borderColor: colors.border.goldBright,
  },
  lockedBtnShadowWrap: {
    borderRadius: radii.xl,
    marginBottom: spacing.md,
  },
  lockedBtnPressed: {
    opacity: 0.92,
    transform: [{ translateY: 2 }],
  },
  lockedBtnLabel: {
    color: colors.text.onGold,
    fontWeight: fontWeight.extrabold,
    fontSize: fontSize.xl4,
    letterSpacing: letterSpacing.wider,
    textTransform: 'uppercase',
    marginLeft: spacing.xl,
  },

  // Dragon Hoard Banner
  hoardBanner: {
    height: 128,
    borderRadius: radii.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border.goldSun,
    position: 'relative',
    backgroundColor: colors.background.telegram,
  },
  hoardImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.55,
  },
  hoardScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlay.scrim,
  },
  hoardContent: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl6,
  },
  hoardOverline: {
    color: colors.text.accent,
    fontSize: fontSize.xxs,
    letterSpacing: letterSpacing.widest,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    fontWeight: fontWeight.semibold,
  },
  hoardTitle: {
    fontSize: fontSize.xl6,
    fontWeight: fontWeight.extrabold,
    color: colors.text.inverse,
    letterSpacing: letterSpacing.tight,
  },
  hoardArrow: {
    position: 'absolute',
    top: spacing.xl2,
    right: spacing.xl2,
  },

  // Tabs
  tabsWrap: {
    backgroundColor: colors.background.pill,
    padding: spacing.md,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xl6,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: colors.brand.gold,
    borderWidth: 1,
    borderColor: colors.border.goldBright,
  },
  tabLabel: {
    fontWeight: fontWeight.bold,
    fontSize: fontSize.base,
    letterSpacing: letterSpacing.wider,
    textTransform: 'uppercase',
    color: colors.text.muted,
  },
  tabLabelActive: {
    color: colors.text.onGold,
  },

  // Transaction history
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl3,
  },
  historyTitle: {
    fontSize: fontSize.xl4,
    fontWeight: fontWeight.extrabold,
    color: colors.brand.gold,
    letterSpacing: letterSpacing.normal,
  },
  historyOverline: {
    fontSize: fontSize.xs,
    color: colors.text.accent,
    letterSpacing: letterSpacing.wide,
    textTransform: 'uppercase',
    fontWeight: fontWeight.semibold,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: spacing.xl8,
    backgroundColor: colors.background.surfaceAlt,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border.subtle,
  },
  emptyIconHalo: {
    width: 96,
    height: 96,
    borderRadius: radii.circle,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl3,
    backgroundColor: colors.overlay.goldSoft,
    borderWidth: 1,
    borderColor: colors.border.goldHalo,
  },
  emptyText: {
    fontSize: fontSize.base,
    color: colors.text.muted,
    textAlign: 'center',
    maxWidth: 220,
    lineHeight: 20,
    fontWeight: fontWeight.medium,
  },
});

export const WALLET_TOKENS = {
  gold: palette.gold,
  onGold: palette.warningInk,
  accent: palette.sun,
  muted: palette.mutedText,
};

export { colors };
