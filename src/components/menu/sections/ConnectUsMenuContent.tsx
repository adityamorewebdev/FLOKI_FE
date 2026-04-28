import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';

type Props = {
  onClose: () => void;
};

const SOCIAL_PLACEHOLDERS = [
  {
    key: 'twitter',
    icon: 'twitter',
    title: 'Twitter',
    body: 'Placeholder social link.',
  },
  {
    key: 'youtube',
    icon: 'youtube',
    title: 'YouTube',
    body: 'Placeholder social link.',
  },
  {
    key: 'instagram',
    icon: 'instagram',
    title: 'Instagram',
    body: 'Placeholder social link.',
  },
];

const ConnectUsMenuContent: React.FC<Props> = ({ onClose }) => {
  return (
    <>
      <MenuInfoHeader
        title="Connect Us"
        subtitle="Placeholder social channels for now."
        onClose={onClose}
      />

      <View style={styles.section}>
        {SOCIAL_PLACEHOLDERS.map(item => (
          <View key={item.key} style={styles.itemCard}>
            <View style={styles.itemIcon}>
              <MaterialCommunityIcons
                name={item.icon}
                size={20}
                color={premiumColors.goldLight}
              />
            </View>
            <View style={styles.itemCopy}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemBody}>{item.body}</Text>
            </View>
          </View>
        ))}
      </View>
    </>
  );
};

export default ConnectUsMenuContent;
