import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';

type Props = {
  onClose: () => void;
};

const TERMS = [
  {
    icon: 'account-check-outline',
    title: 'Account responsibility',
    body: 'You are responsible for keeping your login details safe and your account activity accurate.',
  },
  {
    icon: 'diamond-stone',
    title: 'Rewards and balances',
    body: 'Displayed values can change with network conditions, plan activity, and verification status.',
  },
  {
    icon: 'alert-circle-outline',
    title: 'Service availability',
    body: 'Features may be updated, paused, or adjusted to keep the platform stable and secure.',
  },
  {
    icon: 'refresh-circle',
    title: 'Policy updates',
    body: 'Terms may change as services evolve, and continued use means the latest version applies.',
  },
];

const TermsMenuContent: React.FC<Props> = ({ onClose }) => (
  <>
    <MenuInfoHeader
      title="Terms & Conditions"
      subtitle="The essentials for using FLOKI mining, rewards, and account services."
      onClose={onClose}
    />
    <MenuInfoHero icon="file-document-outline" />
    <View style={styles.section}>
      {TERMS.map(term => (
        <View key={term.title} style={styles.itemCard}>
          <View style={styles.itemIcon}>
            <MaterialCommunityIcons
              name={term.icon}
              size={20}
              color={premiumColors.goldLight}
            />
          </View>
          <View style={styles.itemCopy}>
            <Text style={styles.itemTitle}>{term.title}</Text>
            <Text style={styles.itemBody}>{term.body}</Text>
          </View>
        </View>
      ))}
    </View>
    <MenuInfoCTA label="I Understand" onPress={onClose} />
  </>
);

export default TermsMenuContent;
