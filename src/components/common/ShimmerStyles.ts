import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  clip: {
    overflow: 'hidden',
  },
  band: {
    position: 'absolute',
    top: -40,
    bottom: -40,
    left: 0,
    flexDirection: 'row',
  },
  bar: {
    height: '100%',
  },
  edge: {
    width: 22,
    backgroundColor: colors.overlay.shimmerEdge,
  },
  soft: {
    width: 10,
    backgroundColor: colors.overlay.shimmerSoft,
  },
  core: {
    width: 3,
    backgroundColor: colors.overlay.shimmerCore,
  },
});
