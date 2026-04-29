import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';
import { AppSettings } from '../../../types/authTypes';

type Props = {
  onClose: () => void;
  terms?: AppSettings['terms'] | null;
};

const TermsMenuContent: React.FC<Props> = ({ onClose, terms }) => (
  <>
    <MenuInfoHeader
      title={terms?.title || 'Terms & Conditions'}
      subtitle={
        terms?.subtitle ||
        'The essentials for using FLOKI mining, rewards, and account services.'
      }
      onClose={onClose}
    />
    <MenuInfoHero icon="file-document-outline" />
    <View style={styles.section}>
      {(terms?.items || []).map(term => (
        <View key={term.title} style={styles.itemCard}>
          <View style={styles.itemIcon}>
            <MaterialCommunityIcons
              name={(term.icon || 'file-document-outline') as any}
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
