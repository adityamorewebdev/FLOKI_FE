import React from 'react';
import { Alert, Image, Linking, Pressable, Text, View } from 'react-native';
import { premiumColors } from '../../../theme';
import { AppSettings } from '../../../types/authTypes';
import MenuInfoCTA from '../MenuInfoCTA';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';
import { styles } from '../MenuInfoContent.styles';

type Props = {
  onClose: () => void;
  otherApps?: AppSettings['otherApps'] | null;
};

const OtherAppsMenuContent: React.FC<Props> = ({ onClose, otherApps }) => {
  const handleOpen = async (url: string) => {
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (!canOpen) {
        throw new Error('This link is not supported on your device.');
      }

      await Linking.openURL(url);
    } catch (error: any) {
      Alert.alert('Unable to Open App', error?.message || 'Please try again later.');
    }
  };

  return (
    <>
      <MenuInfoHeader
        title="Other Apps"
        subtitle="Explore partner mining experiences pulled from app settings."
        onClose={onClose}
      />
      <MenuInfoHero icon="apps" compact />

      <View style={[styles.section, styles.otherAppsGrid]}>
        {otherApps && otherApps.length > 0 ? (
          otherApps.map((app) => {
            const buttonDisabled = app.comingSoon || !app.isActive || !app.link;
            const statusLabel = app.comingSoon ? 'Coming Soon' : app.isActive ? 'Live' : 'Inactive';

            return (
              <View key={app.id} style={styles.otherAppsCard}>
                <View style={styles.otherAppsTopRow}>
                  <Image source={{ uri: app.icon }} style={styles.otherAppsIcon} resizeMode="cover" />
                  <View style={styles.otherAppsTextWrap}>
                    <Text style={styles.otherAppsTitle}>{app.name}</Text>
                    <Text style={styles.otherAppsTagline}>{app.tagline}</Text>
                  </View>
                </View>

                <Text style={styles.otherAppsDescription} numberOfLines={4}>
                  {app.description}
                </Text>

                <View style={styles.otherAppsMetaRow}>
                  {app.badge ? (
                    <View style={styles.otherAppsBadge}>
                      <Text style={[styles.otherAppsBadgeText, { color: premiumColors.goldLight }]}>
                        {app.badge}
                      </Text>
                    </View>
                  ) : null}
                  <View style={styles.otherAppsBadge}>
                    <Text style={[styles.otherAppsBadgeText, { color: premiumColors.goldLight }]}>
                      {statusLabel}
                    </Text>
                  </View>
                </View>

                <Pressable
                  style={[
                    styles.otherAppsButton,
                    {
                      backgroundColor: buttonDisabled
                        ? premiumColors.panel
                        : premiumColors.goldLight,
                      borderColor: premiumColors.goldLight,
                    },
                    buttonDisabled && styles.otherAppsButtonDisabled,
                  ]}
                  onPress={() => handleOpen(app.link)}
                  disabled={buttonDisabled}
                  accessibilityRole="button"
                  accessibilityLabel={buttonDisabled ? `${app.name} coming soon` : `Open ${app.name}`}
                >
                  <Text
                    style={[
                      styles.otherAppsButtonText,
                      { color: buttonDisabled ? premiumColors.textMuted : premiumColors.ink },
                    ]}
                  >
                    {buttonDisabled ? 'Coming Soon' : 'Open App'}
                  </Text>
                </Pressable>
              </View>
            );
          })
        ) : (
          <Text style={styles.emptyInline}>No other apps available right now.</Text>
        )}
      </View>

      <MenuInfoCTA label="Close" onPress={onClose} />
    </>
  );
};

export default OtherAppsMenuContent;
