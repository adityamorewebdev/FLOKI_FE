import { StyleSheet } from 'react-native';
import { palette, fontSize, fontWeight, radii, spacing } from '../theme';

export const tabStyles = StyleSheet.create({
  shell: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: 'transparent',
  },

  rail: {
    height: 70,
    paddingHorizontal: spacing.md,
    borderRadius: radii.xl3,
    borderWidth: 2,
    borderColor: palette.tabGold,
    backgroundColor: palette.tabRail,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingBottom: spacing.base,
    shadowColor: palette.tabShadow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 10,
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: spacing.xs,
  },

  centerTabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: -36,
    paddingBottom: spacing.xs,
  },

  centerCircleOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: palette.tabCenterBorder,
    backgroundColor: palette.tabCenterBg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: palette.tabCenterShadow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.55,
    shadowRadius: 16,
    elevation: 12,
    marginBottom: spacing.sm,
  },
  centerCircleInner: {
    width: 56,
    height: 56,
    borderRadius: radii.xl3,
    borderWidth: 2,
    borderColor: palette.tabCenterInnerBorder,
    backgroundColor: palette.tabCenterInner,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerLogo: {
    width: 40,
    height: 40,
  },

  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    borderColor: palette.tabIconBorder,
    backgroundColor: palette.tabIconBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    shadowColor: palette.black,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  iconWrapActive: {
    borderColor: palette.tabActiveBorder,
    backgroundColor: palette.tabActiveBg,
    shadowColor: palette.tabActiveShadow,
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },

  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: palette.tabLabel,
    textAlign: 'center',
  },
  activeLabel: {
    color: palette.tabActiveLabel,
  },
});
