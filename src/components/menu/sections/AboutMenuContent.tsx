import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import { AppSettings } from '../../../types/authTypes';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';

type Props = {
  onClose: () => void;
  about?: AppSettings['about'] | null;
};

const AboutMenuContent: React.FC<Props> = ({ onClose, about }) => (
  <>
    <MenuInfoHeader
      title={about?.title || 'About FLOKI'}
      subtitle={about?.subtitle || ''}
      onClose={onClose}
    />
    <MenuInfoHero icon="information-outline" />
    <View style={styles.section}>
      {(about?.items || []).map(item => (
        <View key={item.title} style={styles.itemCard}>
          <View style={styles.itemIcon}>
            <MaterialCommunityIcons
              name={(item.icon || 'information-outline') as any}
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
    <MenuInfoCTA label="Close" onPress={onClose} />
  </>
);

export default AboutMenuContent;
