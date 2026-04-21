import { StyleSheet } from 'react-native';
import { colors, palette, premiumColors, radii, spacing } from '../../theme';

export const CONFIRM_COLORS = {
  backdrop: colors.overlay.modalScrim,
  panel: premiumColors.navy,
  accent: palette.goldDeep,
  accentLine: premiumColors.hairlineStrong,
  accentLineStrong: 'rgba(199, 168, 92, 0.8)',
  foreground: palette.cream,
};

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: CONFIRM_COLORS.backdrop,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl6,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: CONFIRM_COLORS.panel,
    borderWidth: 1,
    borderColor: CONFIRM_COLORS.accentLineStrong,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.xl5,
    paddingTop: spacing.xl5,
    paddingBottom: spacing.xl3,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: CONFIRM_COLORS.accent,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: CONFIRM_COLORS.accentLine,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  message: {
    fontSize: 15,
    lineHeight: 21,
    color: CONFIRM_COLORS.foreground,
    textAlign: 'center',
    marginBottom: spacing.xl4,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  btnCancel: {
    borderColor: CONFIRM_COLORS.accentLineStrong,
    backgroundColor: colors.background.transparent,
    marginRight: spacing.base,
  },
  btnConfirm: {
    borderColor: CONFIRM_COLORS.accent,
    backgroundColor: CONFIRM_COLORS.accent,
    marginLeft: spacing.base,
  },
  btnTextCancel: {
    fontSize: 14,
    fontWeight: '600',
    color: CONFIRM_COLORS.accent,
    letterSpacing: 0.4,
  },
  btnTextConfirm: {
    fontSize: 14,
    fontWeight: '700',
    color: CONFIRM_COLORS.panel,
    letterSpacing: 0.4,
  },
});
