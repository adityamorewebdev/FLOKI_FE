import { StyleSheet } from 'react-native';
import { COLORS, colors, fontSize, fontWeight, letterSpacing, palette, radii, spacing } from '../../theme';

export { COLORS };

export const styles = StyleSheet.create({
  // Root styles
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  screenRoot: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  phoneShell: {
    flex: 1,
    position: 'relative',
  },
  stoneBg: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.42,
  },
  ambientGlow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay.scrim,
  },
  contentLayer: {
    flex: 1,
    paddingHorizontal: spacing.xl2,
    paddingTop: spacing.xl2,
    zIndex: 2,
  },
  scrollContent: {
    paddingBottom: spacing.xl5,
  },

  // TopBar / Status Row
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    marginBottom: spacing.xl3,
  },
  statusPill: {
    flex: 1,
    height: 44,
    borderRadius: radii.xl2,
    backgroundColor: colors.background.pill,
    borderWidth: 1,
    borderColor: colors.border.subtleAlt,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.base,
    paddingHorizontal: spacing.lg,
  },
  statusMain: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.text.inverse,
  },
  statusAccent: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.text.accent,
  },
  avatarChip: {
    width: 44,
    height: 44,
    borderRadius: radii.xl2,
    borderWidth: 2,
    borderColor: colors.border.accent,
    padding: 3,
    backgroundColor: colors.background.pillAlt,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },

  // CTA Cards Row
  ctaRow: {
    flexDirection: 'row',
    gap: spacing.xl,
    marginBottom: spacing.xl4,
  },
  goldCard: {
    flex: 1,
    minHeight: 132,
    borderRadius: radii.xl,
    padding: spacing.xl3,
    position: 'relative',
    justifyContent: 'center',
  },
  goldCardTitle: {
    fontSize: fontSize.xl4,
    fontWeight: fontWeight.extrabold,
    color: colors.text.onGold,
    marginBottom: spacing.sm,
  },
  goldCardCopy: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.text.onGold,
    lineHeight: 14,
  },
  cardMutedText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: colors.text.onGold,
    marginBottom: spacing.xs,
  },
  goldCardIcon: {
    position: 'absolute',
    right: spacing.xl2,
    top: '40%',
  },

  // Mining Area
  miningWrap: {
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  coinField: {
    width: '100%',
    height: 356,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitalRing: {
    position: 'absolute',
    width: 292,
    height: 292,
    borderRadius: 146,
    borderWidth: 2,
    borderColor: colors.overlay.sunFaint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  runeText: {
    color: colors.overlay.sunText,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    letterSpacing: letterSpacing.wide,
    textAlign: 'center',
    paddingHorizontal: spacing.xl5,
  },
  centerGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.overlay.centerGlow,
  },
  startCoin: {
    width: 218,
    height: 218,
    borderRadius: 109,
    backgroundColor: colors.coin.body,
    borderWidth: 6,
    borderColor: colors.coin.rim,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl6 - 2,
    zIndex: 2,
  },
  mascot: {
    width: 88,
    height: 88,
    marginBottom: spacing.base,
  },
  startTitle: {
    fontSize: fontSize.xl4,
    fontWeight: fontWeight.extrabold,
    color: palette.startInk,
  },
  startTime: {
    fontSize: fontSize.xl3,
    fontWeight: fontWeight.bold,
    color: palette.startInkAlt,
    marginTop: spacing.sm,
  },
  tapCopy: {
    marginBottom: spacing.xl3,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    color: colors.text.accent,
    textAlign: 'center',
  },

  // Floating Elements
  floatingCoin: {
    position: 'absolute',
    borderRadius: 20,
    backgroundColor: colors.coin.floatBody,
    borderWidth: 1,
    borderColor: colors.overlay.lockCoin,
  },
  floatingDot: {
    position: 'absolute',
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: colors.text.accent,
  },

  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    marginBottom: spacing.xl3,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.background.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.lg,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.base,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.text.muted,
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text.accent,
  },
  successValue: {
    color: colors.status.success,
  },

  // Telegram Banner
  telegramBanner: {
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border.goldSun,
    backgroundColor: colors.background.telegram,
    minHeight: 146,
    padding: spacing.xl3,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: spacing.xl5,
  },
  telegramInner: {
    alignItems: 'center',
    zIndex: 2,
  },
  telegramTitle: {
    fontSize: fontSize.xl2,
    fontWeight: fontWeight.extrabold,
    color: colors.text.inverse,
    letterSpacing: letterSpacing.snug,
    marginBottom: spacing.xl4,
  },
  telegramBrand: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    marginBottom: spacing.xl2,
  },
  bitcoinMark: {
    fontSize: fontSize.xl7,
    fontWeight: fontWeight.extrabold,
    color: colors.brand.primary,
  },
  telegramName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.extrabold,
    color: colors.text.accent,
  },
  telegramSub: {
    fontSize: fontSize.xxs,
    fontWeight: fontWeight.semibold,
    color: palette.mist,
    letterSpacing: letterSpacing.tight,
  },
  telegramBadge: {
    width: 44,
    height: 44,
    borderRadius: radii.xl2,
    backgroundColor: colors.brand.telegram,
    alignItems: 'center',
    justifyContent: 'center',
  },
  telegramLink: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.text.inverse,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
    marginTop: spacing.sm,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  actionText: {
    fontSize: fontSize.xs,
    color: colors.text.inverse,
    fontWeight: fontWeight.semibold,
  },
  badge: {
    backgroundColor: colors.status.danger,
    borderRadius: radii.md,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  badgeText: {
    color: colors.text.inverse,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.extrabold,
  },
});
