import { StyleSheet } from 'react-native';
import { colors, fontSize, fontWeight, letterSpacing, palette, radii, shadows, spacing } from '../theme';

export const styles = StyleSheet.create({
  navPressed: {
    opacity: 0.75,
  },
  bottomBarWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  bottomBar: {
    width: '100%',
    height: 84,
    backgroundColor: colors.background.nav,
    borderTopLeftRadius: radii.xl2,
    borderTopRightRadius: radii.xl2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.sm,
    borderTopWidth: 2,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border.gold,
    overflow: 'visible',
  },

  bottomBarBorderTop: {
    height: spacing.md,
    width: '100%',
    backgroundColor: 'transparent',
    borderTopWidth: 1,
    borderColor: colors.border.gold,
    opacity: 0.6,
    marginBottom: -spacing.md,
  },

  bottomBarOrnamentLeft: {
    position: 'absolute',
    left: spacing.md,
    top: spacing.lg,
    bottom: spacing.lg,
    width: spacing.xl2,
    borderLeftWidth: 2,
    borderColor: colors.border.gold,
    borderTopLeftRadius: radii.md,
    borderBottomLeftRadius: radii.md,
    opacity: 0.75,
  },

  bottomBarOrnamentRight: {
    position: 'absolute',
    right: spacing.md,
    top: spacing.lg,
    bottom: spacing.lg,
    width: spacing.xl2,
    borderRightWidth: 2,
    borderColor: colors.border.gold,
    borderTopRightRadius: radii.md,
    borderBottomRightRadius: radii.md,
    opacity: 0.75,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },

  activeNavItem: {},

  navIcon: {
    marginBottom: spacing.md,
  },

  navLabel: {
    color: colors.text.gold,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.tight,
  },

  activeHaloOuter: {
    width: 56,
    height: 56,
    borderRadius: radii.xl3,
    backgroundColor: colors.overlay.goldSoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
    borderWidth: 1.5,
    borderColor: colors.border.goldAccent,
    ...shadows.goldSoft,
  },

  activeHaloInner: {
    width: 46,
    height: 46,
    borderRadius: radii.xl2 + 1,
    backgroundColor: colors.background.nav,
    borderWidth: 1,
    borderColor: colors.border.goldHalo,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeIcon: {
    ...shadows.textGold,
  },

  activeLabel: {
    color: colors.text.gold,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.extrabold,
    letterSpacing: letterSpacing.tight,
  },
  floatingActionPill: {
    position: 'absolute',
    bottom: 88,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.brand.gold,
    borderWidth: 1.5,
    borderColor: colors.border.goldAccent,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boostPill: {
    left: 14,
  },
  giftPill: {
    right: 14,
  },
  floatingActionPressable: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingActionIcon: {
    fontSize: 36,
    color: colors.text.onGold,
  },
});
