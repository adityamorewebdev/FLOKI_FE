import { Platform, StatusBar, StyleSheet } from 'react-native';
import {
  COLORS,
  colors,
  fontSize,
  fontWeight,
  letterSpacing,
  palette,
  premiumButtons,
  premiumColors,
  radii,
  spacing,
} from '../../theme';

export { COLORS };

const androidTopInset =
  Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0;

export const styles = StyleSheet.create({
  // Root styles
  safeArea: {
    flex: 1,
    backgroundColor: premiumColors.ink,
    paddingTop: androidTopInset,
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
    // ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.42,
  },
  ambientGlow: {
    // ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay.scrim,
  },
  contentLayer: {
    flex: 1,
    paddingHorizontal: spacing.xl2,
    paddingTop: spacing.xl2,
    zIndex: 2,
  },
  scrollContent: {
    paddingBottom: 120,
  },

  // TopBar / Status Row
  statusRowWrap: {
    position: 'relative',
    height: 44,
    marginBottom: spacing.xl3,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  statusPill: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    height: 44,
    borderRadius: radii.xl2,
    backgroundColor: premiumColors.panel,
    borderWidth: 1,
    borderColor: premiumColors.hairline,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.base,
    paddingHorizontal: spacing.lg,
  },
  statusMain: {
    fontSize: fontSize.xl4,
    fontWeight: fontWeight.bold,
    color: premiumColors.text,
  },
  statusAccent: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: premiumColors.goldLight,
  },
  avatarChip: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 44,
    height: 44,
    borderRadius: radii.xl2,
    borderWidth: 2,
    borderColor: premiumColors.hairlineStrong,
    padding: 3,
    backgroundColor: premiumColors.panelLift,
    overflow: 'hidden',
    zIndex: 3,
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
    
  },
  goldCard: {
    flex: 1,
    minHeight: 72,
    borderRadius: radii.xl,
    padding: spacing.xl3,
    position: 'relative',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: premiumButtons.primary.borderColor,
    shadowColor: premiumButtons.primary.shadowColor,
    shadowOpacity: premiumButtons.primary.shadowOpacity,
    shadowRadius: premiumButtons.primary.shadowRadius,
    shadowOffset: premiumButtons.primary.shadowOffset,
    elevation: premiumButtons.primary.elevation,
  },
  goldCardTitle: {
    fontSize: fontSize.xl4,
    fontWeight: fontWeight.extrabold,
    color: colors.text.inverse,
    marginBottom: spacing.sm,
  },
  goldCardCopy: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.text.inverse,
    lineHeight: 14,
  },
  cardMutedText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
    color: colors.text.inverse,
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
    // marginTop: spacing.xs,
  },
  coinField: {
    width: '100%',
    height: 320,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitalRing: {
    position: 'absolute',
    width: 251,
    height: 251,
    borderRadius: 146,
    borderWidth: 2,
    borderColor: colors.overlay.sunFaint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  runeText: {
    color: premiumColors.textSoft,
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
    backgroundColor: premiumColors.glow,
  },
  startCoin: {
    width: 218,
    height: 218,
    borderRadius: 109,
    backgroundColor: premiumColors.goldMuted,
    borderWidth: 5,
    borderColor: premiumColors.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    zIndex: 2,
  },
  startCoinImage: {
    borderRadius: 99,
    width: 188,
    height: 188,
  },
  continueBadge: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    backgroundColor: premiumColors.glowSoft,
    color: premiumColors.text,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  mascot: {
    width: 88,
    height: 88,
    // marginBottom: spacing.base,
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
  timerText: {
    marginTop: spacing.base,
    marginBottom: spacing.sm,
    fontSize: fontSize.xl2,
    fontWeight: fontWeight.extrabold,
    color: premiumColors.goldLight,
    textAlign: 'center',
    letterSpacing: letterSpacing.wide,
  },
  tapCopy: {
    marginBottom: spacing.xl2,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    color: premiumColors.text,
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
    backgroundColor: premiumColors.panel,
    borderWidth: 1,
    borderColor: premiumColors.hairline,
    borderRadius: radii.lg,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.base,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: premiumColors.textMuted,
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: premiumColors.goldLight,
  },
  successValue: {
    color: colors.status.success,
  },

  // Telegram Banner
  telegramBanner: {
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    backgroundColor: premiumColors.panel,
    minHeight: 146,
    padding: spacing.xl3,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: spacing.xl3,
  },
  telegramInner: {
    alignItems: 'center',
    zIndex: 2,
  },
  telegramTitle: {
    fontSize: fontSize.xl2,
    fontWeight: fontWeight.extrabold,
    color: premiumColors.text,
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
    color: premiumColors.goldLight,
  },
  telegramName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.extrabold,
    color: premiumColors.goldLight,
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
  telegramTab: {
    borderRadius: radii.xl2,
    backgroundColor: premiumColors.glowSoft,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginRight: spacing.base,
  },
  actionIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  telegramLink: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: premiumColors.text,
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
    color: premiumColors.text,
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

  // PromoCards local styles (moved from PromoCards.tsx)
  promoCardPress: {
    flex: 1,
  },
  multiplierBg: {
    backgroundColor: premiumButtons.primary.backgroundColor,
  },
  speedBg: {
    backgroundColor: premiumColors.gold,
  },
  promoIcon: {
    fontSize: 44,
    color: 'rgba(39, 25, 5, 0.42)',
  },
  promoIconSmall: {
    fontSize: 38,
    color: 'rgba(39, 25, 5, 0.42)',
  },
  goldCardTitleTight: {
    marginBottom: spacing.xs,
  },
  cardMutedTextSm: {
    fontSize: fontSize.sm,
  },

  // Upgrade Multiplier Modal
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay.modalScrim,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl3,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: premiumColors.panel,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.xl3,
    paddingTop: spacing.xl4,
    paddingBottom: spacing.xl3,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xl,
  },
  modalHeaderSpacer: {
    width: 44,
    height: 44,
  },
  modalTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: fontSize.xl6,
    fontWeight: fontWeight.bold,
    color: premiumColors.goldLight,
  },
  modalCloseBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    backgroundColor: premiumColors.panelSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseTxt: {
    fontSize: fontSize.xl5,
    fontWeight: fontWeight.bold,
    color: premiumColors.goldLight,
  },
  modalSubtitle: {
    textAlign: 'center',
    fontSize: fontSize.xl2,
    color: premiumColors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.xl3,
    paddingHorizontal: spacing.base,
  },
  orbitalWrap: {
    height: 320,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitalGlow: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: radii.pill,
    backgroundColor: premiumColors.glow,
  },
  orbitalRingCircle: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.overlay.sunFaint,
  },
  multiplierBubble: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.border.goldLight,
    backgroundColor: premiumColors.panelLift,
    alignItems: 'center',
    justifyContent: 'center',
  },
  multiplierBubbleText: {
    fontSize: fontSize.xl3,
    fontWeight: fontWeight.bold,
    color: premiumColors.goldLight,
  },
  bubbleTop: {
    top: 4,
    alignSelf: 'center',
  },
  bubbleLeft: {
    left: 10,
    top: 92,
  },
  bubbleRight: {
    right: 10,
    top: 100,
  },
  bubbleBottomLeft: {
    left: 18,
    bottom: 24,
  },
  bubbleBottomRight: {
    right: 18,
    bottom: 18,
  },
  gemCore: {
    width: 140,
    height: 140,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: premiumColors.glowSoft,
  },
  gemImage: {
    width: 108,
    height: 108,
  },
  upgradeBtn: {
    alignSelf: 'center',
    minWidth: 180,
    minHeight: 48,
    marginTop: spacing.xl2,
    paddingHorizontal: spacing.xl5,
    borderRadius: radii.pill,
    backgroundColor: premiumButtons.primary.backgroundColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upgradeBtnText: {
    fontSize: fontSize.xl3,
    fontWeight: fontWeight.bold,
    color: colors.text.inverse,
    letterSpacing: letterSpacing.snug,
  },

  // TopHeader inline → moved
  statusPillIcon: {
    fontSize: fontSize.xl2,
  },

  // TelegramBanner inline → moved
  telegramBrandBody: {
    flex: 1,
  },
  telegramSubMargin: {
    marginTop: spacing.sm,
  },
  telegramBadgeIcon: {
    fontSize: fontSize.xl6,
    color: colors.text.inverse,
  },

  // MiningHero floating coins + press wrap
  startCoinPress: {
    zIndex: 2,
  },
  floatingCoinA: {
    width: 67,
    height: 42,
    top: 58,
    left: 72,
    position: 'absolute',
    transform: [{ rotate: '-28deg' }],
  },
  floatingCoinB: {
    width: 50,
    height: 42,
    top: 92,
    right: 40,
    position: 'absolute',
  },
  floatingCoinC: {
    width: 46,
    height: 38,
    bottom: 72,
    left: 66,
    position: 'absolute',
    transform: [{ rotate: '18deg' }],
  },
  floatingCoinD: {
    width: 56,
    height: 44,
    bottom: 80,
    right: 53,
    position: 'absolute',
    transform: [{ rotate: '-26deg' }],
  },
  floatingCoinE: {
    width: 35,
    height: 38,
    bottom: 170,
    left: 28,
    position: 'absolute',
  },
  premiumGoldButtonBase: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '48%',
    backgroundColor: premiumButtons.primaryBase.backgroundColor,
    opacity: 0.55,
  },
  premiumGoldButtonHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '46%',
    backgroundColor: premiumButtons.primaryHighlight.backgroundColor,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
  },
});
