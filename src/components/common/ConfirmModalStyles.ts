import { StyleSheet } from 'react-native';

export const CONFIRM_COLORS = {
  backdrop: 'rgba(0, 0, 0, 0.65)',
  panel: '#040b19',
  accent: '#c7a85c',
  accentLine: 'rgba(199, 168, 92, 0.72)',
  accentLineStrong: 'rgba(199, 168, 92, 0.8)',
  foreground: '#f4f1e8',
};

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: CONFIRM_COLORS.backdrop,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: CONFIRM_COLORS.panel,
    borderWidth: 1,
    borderColor: CONFIRM_COLORS.accentLineStrong,
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 16,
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
    marginTop: 12,
    marginBottom: 14,
  },
  message: {
    fontSize: 15,
    lineHeight: 21,
    color: CONFIRM_COLORS.foreground,
    textAlign: 'center',
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  btnCancel: {
    borderColor: CONFIRM_COLORS.accentLineStrong,
    backgroundColor: 'transparent',
    marginRight: 8,
  },
  btnConfirm: {
    borderColor: CONFIRM_COLORS.accent,
    backgroundColor: CONFIRM_COLORS.accent,
    marginLeft: 8,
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
