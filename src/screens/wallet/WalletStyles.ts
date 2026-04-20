import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const WalletStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl6,
    paddingTop: 0,
    paddingBottom: 140,
  },
  section: {
    marginTop: -spacing.xl,
    marginBottom: spacing.xl8,
  },
  sectionTight: {
    marginBottom: spacing.xl6,
  },
});
