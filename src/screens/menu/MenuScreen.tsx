import React from 'react';
import { SafeAreaView, StatusBar, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ScreenBackground from '../../components/common/ScreenBackground';
import MenuInfoContent, {
  isMenuInfoSection,
} from '../../components/menu/MenuInfoContent';
import { styles as menuInfoStyles } from '../../components/menu/MenuInfoContent.styles';
import { styles } from './MenuScreen.styles';
import { premiumColors } from '../../theme';
import { AuthStackParamList } from '../../types/authTypes';

type Props = NativeStackScreenProps<AuthStackParamList, 'Menu'>;

const MenuScreen: React.FC<Props> = ({ navigation, route }) => {
  const section = route.params?.section;
  const activeSection = isMenuInfoSection(section) ? section : 'notifications';

  return (
    <ScreenBackground variant="account">
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={premiumColors.ink} />
        <View style={menuInfoStyles.backdrop}>
          <MenuInfoContent
            section={activeSection}
            onClose={() => navigation.goBack()}
          />
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
};

export default MenuScreen;
