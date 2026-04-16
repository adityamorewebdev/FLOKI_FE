import { StyleSheet } from 'react-native';

export const MENU_COLORS = {
  overlayDim: 'rgba(0, 0, 0, 0.28)',
  panelSolid: '#040b19',
  panelTint: 'rgba(4, 11, 25, 0.78)',
  accent: '#c7a85c',
  accentLine: 'rgba(199, 168, 92, 0.72)',
  accentLineStrong: 'rgba(199, 168, 92, 0.8)',
  foreground: '#f4f1e8',
  titleShadow: 'rgba(0, 0, 0, 0.35)',
};

export const MENU_BG_URI =
  'https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2Fafac4ae2-d83f-402f-a419-c61bd133def6?alt=media&token=b36ddb37-ea10-41a8-8d74-7cc85200258f';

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
    flex: 1,
    paddingTop: 6,
    paddingBottom: 12,
    overflow: 'hidden',
    backgroundColor: MENU_COLORS.panelSolid,
  },
  closeBtn: {
    alignSelf: 'center',
    marginTop: 8,
    width: 44,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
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
    paddingBottom: 18,
  },
  header: {
    paddingHorizontal: 36,
    paddingBottom: 4,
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
