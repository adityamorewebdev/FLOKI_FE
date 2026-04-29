import React from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LoadingScreen from '../../components/common/LoadingScreen';
import ReportMenuContent from '../../components/menu/sections/ReportMenuContent';
import {
  getCurrentSessionUser,
  rollbackFirebaseSession,
  subscribeToSessionUser,
} from '../../services/authService';
import { colors, fontSize, fontWeight, letterSpacing, premiumColors, radii, spacing } from '../../theme';
import { UserData } from '../../types/authTypes';

const BannedScreen: React.FC = () => {
  const [user, setUser] = React.useState<UserData | null>(getCurrentSessionUser());
  const [signingOut, setSigningOut] = React.useState(false);

  React.useEffect(() => subscribeToSessionUser(setUser), []);

  const handleSignOut = async () => {
    try {
      setSigningOut(true);
      await rollbackFirebaseSession();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={premiumColors.ink} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons
              name="account-cancel-outline"
              size={36}
              color={colors.text.onGold}
            />
          </View>
          <Text style={styles.eyebrow}>ACCOUNT RESTRICTED</Text>
          <Text style={styles.title}>This account is banned</Text>
          <Text style={styles.body}>
            {user?.bannedReason ||
              'Your account has been banned. Please contact support for more information.'}
          </Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSignOut}
            style={styles.button}
            disabled={signingOut}
          >
            <Text style={styles.buttonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.reportCard}>
          <ReportMenuContent embedded />
        </View>
      </ScrollView>

      <LoadingScreen
        visible={signingOut}
        overlay
        message="Signing you out…"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: premiumColors.ink,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl4,
    paddingVertical: spacing.xl4,
    gap: spacing.xl3,
  },
  reportCard: {
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    backgroundColor: premiumColors.panel,
    paddingHorizontal: spacing.xl4,
    paddingVertical: spacing.xl3,
  },
  card: {
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    backgroundColor: premiumColors.panel,
    paddingHorizontal: spacing.xl3,
    paddingVertical: spacing.xl4,
    alignItems: 'center',
  },
  iconWrap: {
    width: 76,
    height: 76,
    borderRadius: radii.circle,
    backgroundColor: premiumColors.goldMuted,
    borderWidth: 1,
    borderColor: premiumColors.goldDeep,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl2,
  },
  eyebrow: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.extrabold,
    letterSpacing: letterSpacing.wide,
    color: premiumColors.goldLight,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  title: {
    fontSize: fontSize.xl5,
    fontWeight: fontWeight.black,
    color: premiumColors.text,
    textAlign: 'center',
    marginBottom: spacing.base,
  },
  body: {
    fontSize: fontSize.base,
    lineHeight: 22,
    fontWeight: fontWeight.medium,
    color: premiumColors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.xl3,
  },
  button: {
    minWidth: 160,
    minHeight: 48,
    borderRadius: radii.pill,
    backgroundColor: premiumColors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl3,
  },
  buttonText: {
    color: colors.text.onGold,
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
  },
});

export default BannedScreen;
