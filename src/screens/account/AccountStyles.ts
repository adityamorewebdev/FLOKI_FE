import { StyleSheet } from 'react-native';
import { fontSize, fontWeight, palette, spacing } from '../../theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl6,
  },
  title: {
    fontSize: fontSize.xl7,
    fontWeight: fontWeight.black,
    color: palette.placeholderTitle,
    marginBottom: spacing.base,
  },
  subtitle: {
    fontSize: fontSize.lg,
    color: palette.placeholderSub,
    textAlign: 'center',
  },
});
