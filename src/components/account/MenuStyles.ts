import { StyleSheet } from 'react-native';
import { palette, premiumColors } from '../../theme';
import { ASSET_URIS } from '../../utils/constants';

export const MENU_COLORS = {
  overlayDim: 'rgba(0, 0, 0, 0.28)',
  panelSolid: premiumColors.navy,
  panelTint: 'rgba(4, 11, 25, 0.78)',
  accent: palette.goldDeep,
  accentLine: premiumColors.hairlineStrong,
  accentLineStrong: 'rgba(199, 168, 92, 0.8)',
  foreground: palette.cream,
  titleShadow: 'rgba(0, 0, 0, 0.35)',
};

export const MENU_BG_URI = ASSET_URIS.MENU_BACKGROUND;

export const styles = StyleSheet.create({
  overlayDim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: MENU_COLORS.overlayDim,
  },
  panel: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 28,
    paddingBottom: 0,
    overflow: 'hidden',
    backgroundColor: MENU_COLORS.panelSolid,
  },
  panelBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  panelTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: MENU_COLORS.panelTint,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 96,
  },
  header: {
    paddingHorizontal: 36,
    paddingTop: 8,
    paddingBottom: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    lineHeight: 30,
    color: MENU_COLORS.accent,
    letterSpacing: 0.5,
    textShadowColor: MENU_COLORS.titleShadow,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 0,
  },
  ornament: {
    marginTop: 4,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ornLine: {
    flex: 1,
    height: 1,
    maxWidth: 78,
    backgroundColor: MENU_COLORS.accentLineStrong,
  },
  ornMiddle: {
    fontSize: 18,
    lineHeight: 18,
    color: MENU_COLORS.accent,
    marginHorizontal: 10,
  },
  list: {
    marginTop: 2,
    paddingTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 12,
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: MENU_COLORS.accentLine,
  },
  iconBox: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  label: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    color: MENU_COLORS.foreground,
  },
});
