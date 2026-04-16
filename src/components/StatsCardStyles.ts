import { StyleSheet } from 'react-native';
import { colors, fontSize, fontWeight, radii, spacing, palette } from '../theme';

export const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: palette.avatarBg,
    borderRadius: radii.lg,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.text.accent,
  },
  title: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  value: {
    color: colors.text.accent,
    fontSize: fontSize.xl2,
    fontWeight: fontWeight.bold,
  },
});
