import { StyleSheet } from 'react-native';
import { palette } from '../../theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.black,
  },
  media: {
    width: '100%',
    height: '100%',
  },
  hidden: {
    width: 0,
    height: 0,
  },
});
