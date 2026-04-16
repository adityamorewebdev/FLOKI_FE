import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl6,
    paddingTop: spacing.xl8 + spacing.xl,
    paddingBottom: 140,
  },
  section: {
    marginBottom: spacing.xl8,
  },
  sectionTight: {
    marginBottom: spacing.xl6,
  },
});
