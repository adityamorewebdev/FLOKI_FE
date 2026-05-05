import React, { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ScreenBackground from '../../components/common/ScreenBackground';
import MenuInfoContent, {
  isMenuInfoSection,
} from '../../components/menu/MenuInfoContent';
import { styles as menuInfoStyles } from '../../components/menu/MenuInfoContent.styles';
import { styles } from './MenuScreen.styles';
import { premiumColors } from '../../theme';
import { AppSettings, AuthStackParamList } from '../../types/authTypes';
import {
  fetchAppSettings,
  getCachedAppSettings,
} from '../../services/appSettingsService';

type Props = NativeStackScreenProps<AuthStackParamList, 'Menu'>;

const MenuScreen: React.FC<Props> = ({ navigation, route }) => {
  const section = route.params?.section;
  const activeSection = isMenuInfoSection(section) ? section : 'notifications';
  const [appSettings, setAppSettings] = useState<AppSettings | null>(
    getCachedAppSettings(),
  );

  useEffect(() => {
    if (appSettings) return;

    fetchAppSettings()
      .then(setAppSettings)
      .catch(() => {
        // Fallback static content will render if settings are unavailable.
      });
  }, [appSettings]);

  return (
    <ScreenBackground variant="account">
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={premiumColors.ink} />
        <View style={menuInfoStyles.backdrop}>
          <MenuInfoContent
            section={activeSection}
            onClose={() => navigation.goBack()}
            faqItems={appSettings?.faqItems}
            terms={appSettings?.terms}
            about={appSettings?.about}
            otherApps={appSettings?.otherApps}
          />
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
};

export default MenuScreen;
